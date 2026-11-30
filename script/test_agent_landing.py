#!/usr/bin/env python3
"""
NEXORED Agent Landing & Appointment Test
Tests the agent landing page and appointment booking flow

Usage:
    python3 script/test_agent_landing.py [--base-url http://localhost:3010]
"""

import argparse
import json
import sys
import uuid
from datetime import datetime, timedelta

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
    parser = argparse.ArgumentParser(description='NEXORED Agent Landing Test')
    parser.add_argument('--base-url', default='http://localhost:3010')
    args = parser.parse_args()

    base = args.base_url.rstrip('/')
    api = f"{base}/api/v1"

    print(f"\n{BOLD}NEXORED Agent Landing & Appointment Test{RESET}\n")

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

    # 1. Login as agent
    print(f"{BLUE}1. Login as Agent{RESET}")
    resp = req('POST', '/auth/login', json={"identifier": "maria@agent.com", "password": "password123"})
    if not resp or resp.status_code != 200:
        print(f"  {RED}❌ Login failed{RESET}")
        sys.exit(1)
    agent_token = resp.json()['data']['tokens']['accessToken']
    print(f"  {GREEN}✅ Agent logged in{RESET}")

    # 2. Get business and items
    print(f"{BLUE}2. Get Business & Items{RESET}")
    resp = req('GET', '/businesses', token=agent_token)
    bid = resp.json()['data'][0]['id']

    resp = req('GET', f'/businesses/{bid}/items?isActive=true', token=agent_token)
    item = resp.json()['data'][0]
    item_id = item['id']
    print(f"  {GREEN}✅ Item: {item['name']}{RESET}")

    # 3. Create landing page
    print(f"{BLUE}3. Create Agent Landing{RESET}")
    slug = f"test-landing-{uuid.uuid4().hex[:8]}"
    resp = req('POST', '/agent-landings', token=agent_token, idempotency=str(uuid.uuid4()), json={
        "slug": slug,
        "title": "Viajes Holguín - La Habana",
        "bio": "Viajes cómodos y seguros. Reserva tu asiento.",
        "phone": "+5359876543",
        "whatsapp": "+5359876543"
    })
    if not resp or resp.status_code != 201:
        print(f"  {RED}❌ Create landing failed: {resp.text if resp else 'Connection Error'}{RESET}")
        sys.exit(1)
    landing = resp.json()['data']
    landing_id = landing['id']
    print(f"  {GREEN}✅ Landing created: {slug}{RESET}")

    # 4. Promote item
    print(f"{BLUE}4. Promote Item on Landing{RESET}")
    resp = req('POST', f'/agent-landings/{landing_id}/promote', token=agent_token, idempotency=str(uuid.uuid4()), json={
        "itemId": item_id,
        "businessId": bid,
        "isFeatured": True,
        "customTitle": "Pasaje Holguín → La Habana",
        "customCopy": "Bus VIP con aire acondicionado. Salida 6:00 AM."
    })
    if resp and resp.status_code == 201:
        print(f"  {GREEN}✅ Item promoted: {resp.json()['data']['item']['name']}{RESET}")
    else:
        print(f"  {RED}❌ Promote failed: {resp.text if resp else 'Connection Error'}{RESET}")

    # 5. Get public landing
    print(f"{BLUE}5. Get Public Landing{RESET}")
    resp = requests.get(f"{base}/api/v1/agent-landings/public/{slug}", timeout=5)
    if resp and resp.status_code == 200:
        data = resp.json()['data']
        print(f"  {GREEN}✅ Public landing: {data['title']}{RESET}")
        print(f"     Promoted items: {len(data['promoted_items'])}")
    else:
        print(f"  {RED}❌ Get public landing failed: {resp.text if resp else 'Connection Error'}{RESET}")

    # 6. Create appointment (public)
    print(f"{BLUE}6. Create Appointment (Public){RESET}")
    future_date = (datetime.now() + timedelta(days=2)).replace(hour=6, minute=0, second=0, microsecond=0).isoformat()
    resp = requests.post(f"{base}/api/v1/agent-landings/public/{slug}/appointments", json={
        "customerName": "Juan Pérez",
        "customerPhone": "+5351234567",
        "customerEmail": "juan@test.com",
        "type": "TRIP",
        "title": "Viaje Holguín → La Habana",
        "description": "Bus VIP",
        "scheduledAt": future_date,
        "durationMinutes": 720,
        "customerNotes": "Origen: Holguín, Destino: La Habana, 2 pasajeros"
    }, timeout=5)
    if resp and resp.status_code == 201:
        apt = resp.json()['data']
        apt_id = apt['id']
        print(f"  {GREEN}✅ Appointment created: {apt_id[:8]}... Status: {apt['status']}{RESET}")
    else:
        print(f"  {RED}❌ Create appointment failed: {resp.text if resp else 'Connection Error'}{RESET}")
        sys.exit(1)

    # 7. Get appointments (agent)
    print(f"{BLUE}7. Get Appointments (Agent){RESET}")
    resp = req('GET', '/agent-landings/appointments', token=agent_token)
    if resp and resp.status_code == 200:
        apts = resp.json()['data']
        print(f"  {GREEN}✅ Appointments: {len(apts)}{RESET}")
    else:
        print(f"  {RED}❌ Get appointments failed: {resp.text if resp else 'Connection Error'}{RESET}")

    # 8. Confirm appointment
    print(f"{BLUE}8. Confirm Appointment{RESET}")
    resp = req('POST', f'/agent-landings/appointments/{apt_id}/confirm', token=agent_token)
    if resp and resp.status_code == 200:
        print(f"  {GREEN}✅ Confirmed: {resp.json()['data'].get('status', resp.json()['data'].get('order', {}).get('status', 'N/A'))}{RESET}")
    else:
        print(f"  {RED}❌ Confirm failed: {resp.text if resp else 'Connection Error'}{RESET}")

    # 9. Get public appointment
    print(f"{BLUE}9. Get Public Appointment{RESET}")
    resp = requests.get(f"{base}/api/v1/agent-landings/public/appointments/{apt_id}", timeout=5)
    if resp and resp.status_code == 200:
        apt = resp.json()['data']
        print(f"  {GREEN}✅ Public appointment: {apt['title']} - {apt['status']}{RESET}")
    else:
        print(f"  {RED}❌ Get public appointment failed: {resp.text if resp else 'Connection Error'}{RESET}")

    # 10. Complete appointment
    print(f"{BLUE}10. Complete Appointment{RESET}")
    resp = req('POST', f'/agent-landings/appointments/{apt_id}/complete', token=agent_token)
    if resp and resp.status_code == 200:
        print(f"  {GREEN}✅ Completed: {resp.json()['data'].get('status', resp.json()['data'].get('order', {}).get('status', 'N/A'))}{RESET}")
    else:
        print(f"  {RED}❌ Complete failed: {resp.text if resp else 'Connection Error'}{RESET}")

    # 11. Delete landing
    print(f"{BLUE}11. Delete Landing{RESET}")
    resp = req('DELETE', f'/agent-landings/{landing_id}', token=agent_token)
    if resp and resp.status_code == 200:
        print(f"  {GREEN}✅ Landing deleted{RESET}")
    else:
        print(f"  {RED}❌ Delete failed: {resp.text if resp else 'Connection Error'}{RESET}")

    print(f"\n{BOLD}{GREEN}Agent landing test completed!{RESET}\n")

if __name__ == '__main__':
    main()