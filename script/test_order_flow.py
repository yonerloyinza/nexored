#!/usr/bin/env python3
"""
NEXORED Order Lifecycle Test
Tests the complete order flow from creation to completion

Usage:
    python3 script/test_order_flow.py [--base-url http://localhost:3010]
"""

import argparse
import json
import sys
import uuid

try:
    import requests
except ImportError:
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "requests", "-q"])
    import requests

GREEN = "\033[92m"
RED = "\033[91m"
YELLOW = "\033[93m"
BLUE = "\033[94m"
RESET = "\033[0m"
BOLD = "\033[1m"

def main():
    parser = argparse.ArgumentParser(description='NEXORED Order Lifecycle Test')
    parser.add_argument('--base-url', default='http://localhost:3010')
    args = parser.parse_args()

    base = args.base_url.rstrip('/')
    api = f"{base}/api/v1"

    print(f"\n{BOLD}NEXORED Order Lifecycle Test{RESET}\n")

    # Helper
    def req(method, path, token=None, **kwargs):
        url = f"{api}{path}"
        headers = kwargs.pop('headers', {})
        if token:
            headers['Authorization'] = f"Bearer {token}"
        if 'idempotency' in kwargs:
            headers['Idempotency-Key'] = kwargs.pop('idempotency')
        try:
            return requests.request(method, url, headers=headers, timeout=10, **kwargs)
        except Exception as e:
            print(f"  {RED}Error: {type(e).__name__}: {e}{RESET}")
            return None

    # 1. Login as agent
    print(f"{BLUE}1. Login as Agent{RESET}")
    resp = req('POST', '/auth/login', json={"identifier": "maria@agent.com", "password": "password123"})
    if not resp or resp.status_code != 200:
        print(f"  {RED}❌ Login failed{RESET}")
        sys.exit(1)
    agent_token = resp.json()['data']['tokens']['accessToken']
    print(f"  {GREEN}✅ Agent logged in{RESET}")

    # 2. Login as cashier
    print(f"{BLUE}2. Login as Cashier{RESET}")
    resp = req('POST', '/auth/login', json={"identifier": "cashier@cafecentral.com", "password": "password123"})
    if not resp or resp.status_code != 200:
        print(f"  {RED}❌ Login failed{RESET}")
        sys.exit(1)
    cashier_token = resp.json()['data']['tokens']['accessToken']
    print(f"  {GREEN}✅ Cashier logged in{RESET}")

    # 3. Get business and items
    print(f"{BLUE}3. Get Business & Items{RESET}")
    resp = req('GET', '/businesses', token=agent_token)
    businesses = resp.json()['data']
    business = businesses[0]
    bid = business['id']
    print(f"  {GREEN}✅ Business: {business['name']} ({bid[:8]}...){RESET}")

    resp = req('GET', f'/businesses/{bid}/items?isActive=true', token=agent_token)
    try:
        items = resp.json()['data']
    except Exception as e:
        items = []
    # Find an active item
    active_items = [i for i in items if i.get('is_active', True)]
    item = active_items[0] if active_items else items[0]
    item_id = item['id']
    print(f"  {GREEN}✅ Item: {item['name']} ({item_id[:8]}...){RESET}")

    # 4. Create order (PICKUP)
    print(f"{BLUE}4. Create Order (PICKUP){RESET}")
    resp = req('POST', f'/businesses/{bid}/orders', token=agent_token, idempotency=str(uuid.uuid4()), json={
        "items": [{"itemId": item_id, "quantity": 1}],
        "deliveryType": "PICKUP",
        "customerPhone": "+5359999999",
        "customerName": "Test Customer"
    })
    if not resp or resp.status_code != 201:
        print(f"  {RED}❌ Create order failed: {resp.text if resp else 'Connection Error'}{RESET}")
        sys.exit(1)
    order = resp.json()['data']
    oid = order['orderId']
    qr_token = order['qrToken']
    print(f"  {GREEN}✅ Order created: {oid[:8]}... Status: {order['status']}{RESET}")
    print(f"     QR Token: {qr_token[:8]}...{qr_token[-8:]}")
    print(f"     Final Price: {order['pricing']['finalPrice']} {order['pricing']['currency']}")

    # 5. Scan QR (Cashier) - RESERVED -> AT_COUNTER
    print(f"{BLUE}5. Scan QR (Cashier) → AT_COUNTER{RESET}")
    resp = req('POST', f'/businesses/{bid}/orders/{oid}/scan', token=cashier_token, idempotency=str(uuid.uuid4()), json={
        "qrToken": qr_token
    })
    if resp and resp.status_code == 200:
        print(f"  {GREEN}✅ Scanned: {resp.json()['data'].get('status', resp.json()['data'].get('order', {}).get('status', 'N/A'))}{RESET}")
    else:
        print(f"  {RED}❌ Scan failed: {resp.text if resp else 'Connection Error'}{RESET}")

    # 6. Process payment - AT_COUNTER -> PAID/COMPLETED
    print(f"{BLUE}6. Process Payment → COMPLETED{RESET}")
    resp = req('POST', f'/businesses/{bid}/orders/{oid}/pay', token=cashier_token, idempotency=str(uuid.uuid4()), json={
        "paymentMethod": "CASH",
        "amountReceived": order['pricing']['finalPrice']
    })
    if resp and resp.status_code == 200:
        print(f"  {GREEN}✅ Paid: {resp.json()['data'].get('status', resp.json()['data'].get('order', {}).get('status', 'N/A'))}{RESET}")
    else:
        print(f"  {RED}❌ Payment failed: {resp.text if resp else 'Connection Error'}{RESET}")

    # 7. Verify order events
    print(f"{BLUE}7. Verify Order Events{RESET}")
    resp = req('GET', f'/businesses/{bid}/orders/{oid}/events', token=agent_token)
    if resp and resp.status_code == 200:
        events = resp.json()['data']
        print(f"  {GREEN}✅ Events: {len(events)}{RESET}")
        for e in events:
            print(f"     {e['from_status'] or 'START'} → {e['to_status']} (by {e['actor_role']})")
    else:
        print(f"  {RED}❌ Get events failed{RESET}")

    # 8. Get public ticket
    print(f"{BLUE}8. Get Public Ticket (Magic Link){RESET}")
    resp = requests.get(f"{base}/api/v1/public/tickets/{qr_token}", timeout=5)
    if resp and resp.status_code == 200:
        ticket = resp.json()['data']
        print(f"  {GREEN}✅ Public ticket: {ticket['order']['status']}{RESET}")
    else:
        print(f"  {RED}❌ Public ticket failed: {resp.text if resp else 'Connection Error'}{RESET}")

    # 9. Generate PDF
    print(f"{BLUE}9. Generate Ticket PDF{RESET}")
    resp = req('POST', f'/businesses/{bid}/orders/{oid}/ticket/pdf', token=agent_token)
    if resp and resp.status_code == 200:
        print(f"  {GREEN}✅ PDF generated: {resp.json()['data']['pdfUrl'][:60]}...{RESET}")
    else:
        print(f"  {RED}❌ PDF generation failed: {resp.text if resp else 'Connection Error'}{RESET}")

    print(f"\n{BOLD}{GREEN}Order lifecycle test completed!{RESET}\n")

if __name__ == '__main__':
    main()