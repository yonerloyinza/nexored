#!/usr/bin/env python3
"""
NEXORED Delivery Flow Test (Dual QR)
Tests the delivery order flow with pickup scan and delivery scan

Usage:
    python3 script/test_delivery_flow.py [--base-url http://localhost:3010]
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
BLUE = "\033[94m"
RESET = "\033[0m"
BOLD = "\033[1m"

def main():
    parser = argparse.ArgumentParser(description='NEXORED Delivery Flow Test')
    parser.add_argument('--base-url', default='http://localhost:3010')
    args = parser.parse_args()

    base = args.base_url.rstrip('/')
    api = f"{base}/api/v1"

    print(f"\n{BOLD}NEXORED Delivery Flow Test (Dual QR){RESET}\n")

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
            print(f"  {RED}Connection error: {e}{RESET}")
            return None

    # Login
    print(f"{BLUE}1. Login (Agent, Cashier, Courier){RESET}")
    resp = req('POST', '/auth/login', json={"identifier": "maria@agent.com", "password": "password123"})
    agent_token = resp.json()['data']['tokens']['accessToken']

    resp = req('POST', '/auth/login', json={"identifier": "cashier@cafecentral.com", "password": "password123"})
    cashier_token = resp.json()['data']['tokens']['accessToken']

    resp = req('POST', '/auth/login', json={"identifier": "juan@courier.com", "password": "password123"})
    courier_token = resp.json()['data']['tokens']['accessToken']
    print(f"  {GREEN}✅ All users logged in{RESET}")

    # Get business and items
    resp = req('GET', '/businesses', token=agent_token)
    bid = resp.json()['data'][0]['id']

    resp = req('GET', f'/businesses/{bid}/items?isActive=true', token=agent_token)
    items = resp.json()['data']
    active_items = [i for i in items if i.get('is_active', True)]
    item_id = (active_items[0] if active_items else items[0])['id']

    # Create delivery order
    print(f"{BLUE}2. Create Delivery Order (COD){RESET}")
    resp = req('POST', f'/businesses/{bid}/orders', token=agent_token, idempotency=str(uuid.uuid4()), json={
        "items": [{"itemId": item_id, "quantity": 1}],
        "deliveryType": "DELIVERY",
        "customerPhone": "+5357777777",
        "customerName": "Delivery Customer",
        "deliveryAddress": "Calle 23 #456, Vedado",
        "deliveryLat": 23.1345,
        "deliveryLng": -82.3876,
        "notes": "Entregar en portería"
    })
    if not resp or resp.status_code != 201:
        print(f"  {RED}❌ Create order failed: {resp.text if resp else 'Connection Error'}{RESET}")
        sys.exit(1)
    order = resp.json()['data']
    oid = order['orderId']
    qr_token = order['qrToken']
    print(f"  {GREEN}✅ Delivery order created: {oid[:8]}...{RESET}")

    # Scan QR at counter (Cashier) - RESERVED -> AT_COUNTER
    print(f"{BLUE}3. Scan at Counter (Cashier) → AT_COUNTER{RESET}")
    resp = req('POST', f'/businesses/{bid}/orders/{oid}/scan', token=cashier_token, idempotency=str(uuid.uuid4()), json={
        "qrToken": qr_token
    })
    if resp and resp.status_code == 200:
        print(f"  {GREEN}✅ Status: {resp.json()['data'].get('status', resp.json()['data'].get('order', {}).get('status', 'N/A'))}{RESET}")
    else:
        print(f"  {RED}❌ Scan failed: {resp.text if resp else 'Connection Error'}{RESET}")

    # Process payment (COD) - AT_COUNTER -> PAID
    print(f"{BLUE}4. Process Payment (COD) → PAID{RESET}")
    resp = req('POST', f'/businesses/{bid}/orders/{oid}/pay', token=cashier_token, idempotency=str(uuid.uuid4()), json={
        "paymentMethod": "COD",
        "amountReceived": order['pricing']['finalPrice']
    })
    if resp and resp.status_code == 200:
        print(f"  {GREEN}✅ Status: {resp.json()['data'].get('status', resp.json()['data'].get('order', {}).get('status', 'N/A'))}{RESET}")
    else:
        print(f"  {RED}❌ Payment failed: {resp.text if resp else 'Connection Error'}{RESET}")

    # Scan #1 (Courier Pickup) - PAID -> IN_TRANSIT
    print(f"{BLUE}5. Scan #1 (Courier Pickup) → IN_TRANSIT{RESET}")
    resp = req('POST', f'/businesses/{bid}/orders/{oid}/scan', token=courier_token, idempotency=str(uuid.uuid4()), json={
        "qrToken": qr_token
    })
    if resp and resp.status_code == 200:
        print(f"  {GREEN}✅ Status: {resp.json()['data'].get('status', resp.json()['data'].get('order', {}).get('status', 'N/A'))}{RESET}")
    else:
        print(f"  {RED}❌ Scan #1 failed: {resp.text if resp else 'Connection Error'}{RESET}")

    # Scan #2 (Courier Delivery) - IN_TRANSIT -> COMPLETED
    print(f"{BLUE}6. Scan #2 (Courier Delivery) → COMPLETED{RESET}")
    resp = req('POST', f'/businesses/{bid}/orders/{oid}/deliver', token=courier_token, idempotency=str(uuid.uuid4()), json={
        "qrToken": qr_token,
        "collectedAmount": order['pricing']['finalPrice'],
        "location": {"lat": 23.1350, "lng": -82.3880}
    })
    if resp and resp.status_code == 200:
        print(f"  {GREEN}✅ Status: {resp.json()['data'].get('status', resp.json()['data'].get('order', {}).get('status', 'N/A'))}{RESET}")
    else:
        print(f"  {RED}❌ Scan #2 failed: {resp.text if resp else 'Connection Error'}{RESET}")

    # Verify events
    print(f"{BLUE}7. Verify Order Events{RESET}")
    resp = req('GET', f'/businesses/{bid}/orders/{oid}/events', token=agent_token)
    if resp and resp.status_code == 200:
        events = resp.json()['data']
        print(f"  {GREEN}✅ Events: {len(events)}{RESET}")
        for e in events:
            print(f"     {e['from_status'] or 'START'} → {e['to_status']} (by {e['actor_role']})")

    print(f"\n{BOLD}{GREEN}Delivery flow test completed!{RESET}\n")

if __name__ == '__main__':
    main()