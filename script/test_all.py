#!/usr/bin/env python3
"""
NEXORED Health Check & Endpoint Test Script
Tests all services and API endpoints

Usage:
    python3 script/test_all.py [--base-url http://localhost:3010] [--pwa-url http://localhost:3011]
"""

import argparse
import json
import sys
import time
from datetime import datetime, timedelta

try:
    import requests
except ImportError:
    print("Installing requests...")
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "requests", "-q"])
    import requests

# Colors for terminal output
GREEN = "\033[92m"
RED = "\033[91m"
YELLOW = "\033[93m"
BLUE = "\033[94m"
RESET = "\033[0m"
BOLD = "\033[1m"

class TestRunner:
    def __init__(self, base_url: str, pwa_url: str):
        self.base_url = base_url.rstrip('/')
        self.pwa_url = pwa_url.rstrip('/')
        self.api_url = f"{self.base_url}/api/v1"
        self.passed = 0
        self.failed = 0
        self.skipped = 0
        self.results = []
        self.tokens = {}
        self.data = {}

    def log(self, status: str, message: str, details: str = ""):
        if status == "PASS":
            self.passed += 1
            icon = f"{GREEN}✅{RESET}"
        elif status == "FAIL":
            self.failed += 1
            icon = f"{RED}❌{RESET}"
        elif status == "SKIP":
            self.skipped += 1
            icon = f"{YELLOW}⏭️{RESET}"
        else:
            icon = f"{BLUE}ℹ️{RESET}"
        
        print(f"  {icon} {message}")
        if details:
            print(f"     {details}")
        self.results.append({"status": status, "message": message, "details": details})

    def request(self, method: str, endpoint: str, **kwargs):
        print(f"  [REQ] {method} {endpoint}", flush=True)
        url = f"{self.api_url}{endpoint}" if not endpoint.startswith('http') else endpoint
        headers = kwargs.pop('headers', {})
        if 'token' in kwargs:
            token = kwargs.pop('token')
            headers['Authorization'] = f"Bearer {token}"
        if 'idempotency' in kwargs:
            headers['Idempotency-Key'] = kwargs.pop('idempotency')
        
        try:
            response = requests.request(method, url, headers=headers, timeout=10, **kwargs)
            import time; time.sleep(0.1)
            print(f"     [RET] {repr(response)}")
            return response
        except Exception as e:
            print(f"     [EXC] {type(e).__name__}: {str(e)[:80]}")
            return None

    def section(self, title: str):
        print(f"\n{BOLD}{BLUE}{'='*60}{RESET}")
        print(f"{BOLD}{BLUE}  {title}{RESET}")
        print(f"{BOLD}{BLUE}{'='*60}{RESET}")

    # ============================================
    # HEALTH CHECKS
    # ============================================

    def check_services(self):
        self.section("1. HEALTH CHECKS - Infraestructura")

        # Backend Health
        try:
            resp = requests.get(f"{self.base_url}/api/v1/health", timeout=5)
            if resp.status_code == 200:
                self.log("PASS", "Backend Health Check", f"Status: {resp.status_code}")
            else:
                self.log("FAIL", "Backend Health Check", f"Status: {resp.status_code}")
        except Exception as e:
            self.log("FAIL", "Backend Health Check", str(e))

        # Backend Readiness
        try:
            resp = requests.get(f"{self.base_url}/api/v1/health/ready", timeout=5)
            if resp.status_code == 200:
                self.log("PASS", "Backend Readiness", f"Status: {resp.status_code}")
            else:
                self.log("FAIL", "Backend Readiness", f"Status: {resp.status_code}")
        except Exception as e:
            self.log("FAIL", "Backend Readiness", str(e))

        # PWA
        try:
            resp = requests.get(f"{self.pwa_url}/manifest.json", timeout=5)
            if resp.status_code == 200:
                self.log("PASS", "PWA Client", f"Status: {resp.status_code}")
            else:
                self.log("FAIL", "PWA Client", f"Status: {resp.status_code}")
        except Exception as e:
            self.log("FAIL", "PWA Client", str(e))

        # RustFS S3
        try:
            resp = requests.get(f"http://localhost:9002/minio/health/live", timeout=5)
            if resp.status_code == 200:
                self.log("PASS", "RustFS S3 API", f"Status: {resp.status_code}")
            else:
                self.log("FAIL", "RustFS S3 API", f"Status: {resp.status_code}")
        except Exception as e:
            self.log("FAIL", "RustFS S3 API", str(e))

        # RustFS Console
        try:
            resp = requests.get("http://localhost:9003", timeout=5)
            if resp.status_code in [200, 301, 302, 401, 403]:
                self.log("PASS", "RustFS Console", f"Status: {resp.status_code} (auth required)")
            else:
                self.log("FAIL", "RustFS Console", f"Status: {resp.status_code}")
        except Exception as e:
            self.log("FAIL", "RustFS Console", str(e))

        # PostgreSQL
        try:
            import subprocess
            result = subprocess.run(
                ["docker", "exec", "nexored-postgres", "pg_isready", "-U", "nexored", "-d", "nexored"],
                capture_output=True, text=True, timeout=5
            )
            if result.returncode == 0:
                self.log("PASS", "PostgreSQL", "Ready")
            else:
                self.log("FAIL", "PostgreSQL", result.stderr)
        except Exception as e:
            self.log("FAIL", "PostgreSQL", str(e))

        # Redis
        try:
            import subprocess
            result = subprocess.run(
                ["docker", "exec", "nexored-redis", "redis-cli", "ping"],
                capture_output=True, text=True, timeout=5
            )
            if "PONG" in result.stdout:
                self.log("PASS", "Redis", "PONG")
            else:
                self.log("FAIL", "Redis", result.stderr or result.stdout)
        except Exception as e:
            self.log("FAIL", "Redis", str(e))

    # ============================================
    # AUTH ENDPOINTS
    # ============================================

    def test_auth(self):
        self.section("2. AUTH ENDPOINTS")

        # Login as Owner
        resp = self.request('POST', '/auth/login', json={
            "identifier": "owner@cafecentral.com",
            "password": "password123"
        })
        if resp is not None and resp.status_code == 200:
            data = resp.json()['data']
            self.tokens['owner'] = data['tokens']['accessToken']
            self.tokens['owner_refresh'] = data['tokens']['refreshToken']
            self.data['owner'] = data['user']
            self.log("PASS", "Login (Owner)", f"User: {data['user']['fullName']}")
        else:
            self.log("FAIL", "Login (Owner)", f"Status: {resp.status_code}")

        # Login as Cashier
        resp = self.request('POST', '/auth/login', json={
            "identifier": "cashier@cafecentral.com",
            "password": "password123"
        })
        if resp is not None and resp.status_code == 200:
            data = resp.json()['data']
            self.tokens['cashier'] = data['tokens']['accessToken']
            self.log("PASS", "Login (Cashier)", f"User: {data['user']['fullName']}")
        else:
            self.log("FAIL", "Login (Cashier)", f"Status: {resp.status_code}")

        # Login as Agent
        resp = self.request('POST', '/auth/login', json={
            "identifier": "maria@agent.com",
            "password": "password123"
        })
        if resp is not None and resp.status_code == 200:
            data = resp.json()['data']
            self.tokens['agent'] = data['tokens']['accessToken']
            self.log("PASS", "Login (Agent)", f"User: {data['user']['fullName']}")
        else:
            self.log("FAIL", "Login (Agent)", f"Status: {resp.status_code}")

        # Login as Courier
        resp = self.request('POST', '/auth/login', json={
            "identifier": "juan@courier.com",
            "password": "password123"
        })
        if resp is not None and resp.status_code == 200:
            data = resp.json()['data']
            self.tokens['courier'] = data['tokens']['accessToken']
            self.log("PASS", "Login (Courier)", f"User: {data['user']['fullName']}")
        else:
            self.log("FAIL", "Login (Courier)", f"Status: {resp.status_code}")

        # Get current user
        if 'owner' in self.tokens:
            resp = self.request('GET', '/auth/me', token=self.tokens['owner'])
            if resp is not None and resp.status_code == 200:
                self.log("PASS", "Get Current User (me)", f"Email: {resp.json()['data']['email']}")
            else:
                self.log("FAIL", "Get Current User (me)", f"Status: {resp.status_code}")

        # OTP Request
        resp = self.request('POST', '/auth/otp/request', json={
            "phone": "+5351111111",
            "purpose": "history_access"
        })
        if resp is not None and resp.status_code == 200:
            self.log("PASS", "OTP Request", f"Expires in: {resp.json()['data'].get('expiresIn', 'N/A')}s")
        else:
            self.log("FAIL", "OTP Request", f"Status: {resp.status_code}")

        # Invalid login
        resp = self.request('POST', '/auth/login', json={
            "identifier": "wrong@test.com",
            "password": "wrongpassword"
        })
        if resp is not None and resp.status_code == 401:
            self.log("PASS", "Invalid Login (401)", "Correctly rejected")
        else:
            self.log("FAIL", "Invalid Login (401)", f"Status: {resp.status_code}")

    # ============================================
    # BUSINESS ENDPOINTS
    # ============================================

    def test_business(self):
        self.section("3. BUSINESS ENDPOINTS")

        if 'owner' not in self.tokens:
            self.log("SKIP", "Business tests", "No owner token")
            return

        token = self.tokens['owner']

        # Get my businesses
        resp = self.request('GET', '/businesses', token=token)
        if resp is not None and resp.status_code == 200:
            businesses = resp.json()['data']
            if businesses:
                self.data['business'] = businesses[0]
                self.data['business_id'] = businesses[0]['id']
                self.log("PASS", "Get My Businesses", f"Found: {len(businesses)} business(es)")
            else:
                self.log("FAIL", "Get My Businesses", "No businesses found")
        else:
            self.log("FAIL", "Get My Businesses", f"Status: {resp.status_code}")

        if 'business_id' not in self.data:
            return

        bid = self.data['business_id']

        # Get business by ID
        resp = self.request('GET', f'/businesses/{bid}', token=token)
        if resp is not None and resp.status_code == 200:
            self.log("PASS", "Get Business by ID", f"Name: {resp.json()['data']['name']}")
        else:
            self.log("FAIL", "Get Business by ID", f"Status: {resp.status_code}")

        # Get members
        resp = self.request('GET', f'/businesses/{bid}/members', token=token)
        if resp is not None and resp.status_code == 200:
            members = resp.json()['data']
            self.log("PASS", "Get Business Members", f"Found: {len(members)} member(s)")
        else:
            self.log("FAIL", "Get Business Members", f"Status: {resp.status_code}")

        # Update business
        resp = self.request('PATCH', f'/businesses/{bid}', token=token, json={
            "description": "Updated description for testing"
        })
        if resp is not None and resp.status_code == 200:
            self.log("PASS", "Update Business", "Description updated")
        else:
            self.log("FAIL", "Update Business", f"Status: {resp.status_code}")

    # ============================================
    # ITEMS ENDPOINTS
    # ============================================

    def test_items(self):
        self.section("4. ITEMS (CATALOG) ENDPOINTS")

        if 'owner' not in self.tokens or 'business_id' not in self.data:
            self.log("SKIP", "Items tests", "No owner token or business")
            return

        token = self.tokens['owner']
        bid = self.data['business_id']

        # List items
        resp = self.request('GET', f'/businesses/{bid}/items?isActive=true', token=token)
        if resp is not None and resp.status_code == 200:
            items = resp.json()['data']
            self.data['items'] = items
            self.log("PASS", "List Items", f"Found: {len(items)} item(s)")
            active_items = [i for i in items if i.get('is_active', True)]
            if active_items:
                self.data['item_id'] = active_items[0]['id']
                self.data['item_type'] = active_items[0]['type']
            elif items:
                self.data['item_id'] = items[0]['id']
                self.data['item_type'] = items[0]['type']
        else:
            self.log("FAIL", "List Items", f"Status: {resp.status_code}")

        # Get item by ID
        if 'item_id' in self.data:
            resp = self.request('GET', f'/businesses/{bid}/items/{self.data["item_id"]}', token=token)
            if resp is not None and resp.status_code == 200:
                self.log("PASS", "Get Item by ID", f"Name: {resp.json()['data']['name']}")
            else:
                self.log("FAIL", "Get Item by ID", f"Status: {resp.status_code}")

        # Filter by type
        resp = self.request('GET', f'/businesses/{bid}/items?type=PHYSICAL_PRODUCT', token=token)
        if resp is not None and resp.status_code == 200:
            self.log("PASS", "Filter Items by Type", f"Physical products: {len(resp.json()['data'])}")
        else:
            self.log("FAIL", "Filter Items by Type", f"Status: {resp.status_code}")

        # Create item (Owner only)
        import uuid
        resp = self.request('POST', f'/businesses/{bid}/items', token=token, idempotency=str(uuid.uuid4()), json={
            "type": "PHYSICAL_PRODUCT",
            "name": "Test Product",
            "description": "A test product",
            "basePrice": 10000,
            "currency": "CUP",
            "stockQuantity": 50,
            "details": {
                "variants": [{"sku": "TEST-001", "name": "Default", "priceAdjustment": 0, "stock": 50}],
                "images": []
            }
        })
        if resp is not None and resp.status_code == 201:
            self.data['test_item_id'] = resp.json()['data']['id']
            self.log("PASS", "Create Item", f"ID: {resp.json()['data']['id'][:8]}...")
        else:
            self.log("FAIL", "Create Item", f"Status: {resp.status_code} - {(resp.text if resp else '')}")

        # Delete item (soft)
        if 'test_item_id' in self.data:
            resp = self.request('DELETE', f'/businesses/{bid}/items/{self.data["test_item_id"]}', token=token)
            if resp is not None and resp.status_code == 200:
                self.log("PASS", "Delete Item (soft)", "Item deactivated")
            else:
                self.log("FAIL", "Delete Item (soft)", f"Status: {resp.status_code}")

    # ============================================
    # ORDERS ENDPOINTS
    # ============================================

    def test_orders(self):
        self.section("5. ORDERS ENDPOINTS")

        if 'agent' not in self.tokens or 'business_id' not in self.data:
            self.log("SKIP", "Orders tests", "No agent token or business")
            return

        token = self.tokens['agent']
        bid = self.data['business_id']

        # Need an item ID
        if 'item_id' not in self.data:
            # Fetch items
            resp = self.request('GET', f'/businesses/{bid}/items?isActive=true', token=token)
            if resp is not None and resp.status_code == 200:
                items = resp.json()['data']
                if items:
                    self.data['item_id'] = items[0]['id']

        if 'item_id' not in self.data:
            self.log("SKIP", "Orders tests", "No items available")
            return

        # Create order
        import uuid
        resp = self.request('POST', f'/businesses/{bid}/orders', token=token, idempotency=str(uuid.uuid4()), json={
            "items": [{"itemId": self.data['item_id'], "quantity": 1}],
            "deliveryType": "PICKUP",
            "customerPhone": "+5359999999",
            "customerName": "Test Customer"
        })
        if resp is not None and resp.status_code == 201:
            order_data = resp.json()['data']
            self.data['order_id'] = order_data['orderId']
            self.data['qr_token'] = order_data['qrToken']
            self.data['magic_link_token'] = order_data['magicLinkToken']
            self.log("PASS", "Create Order", f"Order: {order_data['orderId'][:8]}... Status: {order_data['status']}")
        else:
            self.log("FAIL", "Create Order", f"Status: {resp.status_code} - {(resp.text if resp else '')}")
            return

        oid = self.data['order_id']

        # Get order by ID
        resp = self.request('GET', f'/businesses/{bid}/orders/{oid}', token=self.tokens['cashier'] if 'cashier' in self.tokens else token)
        if resp is not None and resp.status_code == 200:
            self.log("PASS", "Get Order by ID", f"Status: {resp.json()['data'].get('status', resp.json()['data'].get('order', {}).get('status', 'N/A'))}")
        else:
            self.log("FAIL", "Get Order by ID", f"Status: {resp.status_code}")

        # List orders
        resp = self.request('GET', f'/businesses/{bid}/orders?take=10', token=token)
        if resp is not None and resp.status_code == 200:
            orders = resp.json()['data']
            self.log("PASS", "List Orders", f"Found: {len(orders)} order(s)")
        else:
            self.log("FAIL", "List Orders", f"Status: {resp.status_code}")

        # Get order events
        resp = self.request('GET', f'/businesses/{bid}/orders/{oid}/events', token=token)
        if resp is not None and resp.status_code == 200:
            events = resp.json()['data']
            self.log("PASS", "Get Order Events", f"Events: {len(events)}")
        else:
            self.log("FAIL", "Get Order Events", f"Status: {resp.status_code}")

        # Scan QR (Cashier)
        if 'cashier' in self.tokens and 'qr_token' in self.data:
            ctoken = self.tokens['cashier']
            resp = self.request('POST', f'/businesses/{bid}/orders/{oid}/scan', token=ctoken, idempotency=str(uuid.uuid4()), json={
                "qrToken": self.data['qr_token']
            })
            if resp is not None and resp.status_code == 200:
                self.log("PASS", "Scan QR (Cashier)", f"New status: {resp.json()['data'].get('status', resp.json()['data'].get('order', {}).get('status', 'N/A'))}")
            else:
                self.log("FAIL", "Scan QR (Cashier)", f"Status: {resp.status_code} - {(resp.text if resp else '')}")

        # Process payment
        if 'cashier' in self.tokens:
            ctoken = self.tokens['cashier']
            # Get final price from order
            order_resp = self.request('GET', f'/businesses/{bid}/orders/{oid}', token=ctoken)
            final_price = 0
            if order_resp and order_resp.status_code == 200:
                final_price = order_resp.json()['data']['final_price']
            resp = self.request('POST', f'/businesses/{bid}/orders/{oid}/pay', token=ctoken, idempotency=str(uuid.uuid4()), json={
                "paymentMethod": "CASH",
                "amountReceived": final_price
            })
            if resp is not None and resp.status_code == 200:
                self.log("PASS", "Process Payment", f"New status: {resp.json()['data'].get('status', resp.json()['data'].get('order', {}).get('status', 'N/A'))}")
            else:
                self.log("FAIL", "Process Payment", f"Status: {resp.status_code} - {(resp.text if resp else '')}")

        # Cancel order (create a new one first)
        resp = self.request('POST', f'/businesses/{bid}/orders', token=token, idempotency=str(uuid.uuid4()), json={
            "items": [{"itemId": self.data['item_id'], "quantity": 1}],
            "deliveryType": "PICKUP",
            "customerPhone": "+5358888888",
            "customerName": "Cancel Test"
        })
        if resp is not None and resp.status_code == 201:
            cancel_order_id = resp.json()['data']['orderId']
            resp = self.request('POST', f'/businesses/{bid}/orders/{cancel_order_id}/cancel', token=token, idempotency=str(uuid.uuid4()), json={
                "reason": "Test cancellation"
            })
            if resp is not None and resp.status_code == 200:
                self.log("PASS", "Cancel Order", f"Status: {resp.json()['data'].get('status', resp.json()['data'].get('order', {}).get('status', 'N/A'))}")
            else:
                self.log("FAIL", "Cancel Order", f"Status: {resp.status_code}")

        # Get public ticket (magic link)
        if 'magic_link_token' in self.data:
            resp = requests.get(f"{self.base_url}/api/v1/public/tickets/{self.data['qr_token']}", timeout=5)
            if resp is not None and resp.status_code == 200:
                self.log("PASS", "Get Public Ticket", f"Status: {resp.json()['data']['order']['status']}")
            else:
                self.log("FAIL", "Get Public Ticket", f"Status: {resp.status_code}")

    # ============================================
    # WALLET & SETTLEMENT ENDPOINTS
    # ============================================

    def test_wallet(self):
        self.section("6. WALLET & SETTLEMENT ENDPOINTS")

        if 'agent' not in self.tokens or 'business_id' not in self.data:
            self.log("SKIP", "Wallet tests", "No agent token or business")
            return

        token = self.tokens['agent']
        bid = self.data['business_id']

        # Get my wallets
        resp = self.request('GET', f'/businesses/{bid}/wallets', token=token)
        if resp is not None and resp.status_code == 200:
            wallets = resp.json()['data']
            self.log("PASS", "Get My Wallets", f"Found: {len(wallets)} wallet(s)")
            if wallets:
                self.data['wallet_id'] = wallets[0]['id']
        else:
            self.log("FAIL", "Get My Wallets", f"Status: {resp.status_code}")

        # Get wallet transactions
        if 'wallet_id' in self.data:
            resp = self.request('GET', f'/businesses/{bid}/wallets/{self.data["wallet_id"]}/transactions', token=token)
            if resp is not None and resp.status_code == 200:
                txs = resp.json()['data']
                self.log("PASS", "Get Wallet Transactions", f"Found: {len(txs)} transaction(s)")
            else:
                    self.log("FAIL", "Get Wallet Transactions", f"Status: {resp.status_code}")

        # Request settlement
        if 'wallet_id' in self.data:
            import uuid
            resp = self.request('POST', f'/businesses/{bid}/wallets/settlements', token=token, idempotency=str(uuid.uuid4()), json={
                "walletId": self.data['wallet_id'],
                "amount": 1000,
                "method": "TRANSFER"
            })
            if resp is not None and resp.status_code == 201:
                self.data['settlement_id'] = resp.json()['data']['id']
                self.log("PASS", "Request Settlement", f"ID: {resp.json()['data']['id'][:8]}... Status: {resp.json()['data'].get('status', resp.json()['data'].get('order', {}).get('status', 'N/A'))}")
            elif resp is not None and resp.status_code == 409:
                self.log("SKIP", "Request Settlement", "Insufficient available balance (expected for new agent)")
            else:
                self.log("FAIL", "Request Settlement", f"Status: {resp.status_code} - {(resp.text if resp else '')}")

        # List settlements
        resp = self.request('GET', f'/businesses/{bid}/wallets/settlements', token=token)
        if resp is not None and resp.status_code == 200:
            settlements = resp.json()["data"] or []
            if not isinstance(settlements, list):
                settlements = []
            self.log("PASS", "List Settlements", f"Found: {len(settlements)} settlement(s)")
        else:
            self.log("FAIL", "List Settlements", f"Status: {resp.status_code}")

        # Dual confirmation (if settlement exists)
        if 'settlement_id' in self.data and 'owner' in self.tokens:
            sid = self.data['settlement_id']
            # Owner marks as paid
            resp = self.request('POST', f'/businesses/{bid}/wallets/settlements/{sid}/mark-paid', token=self.tokens['owner'], json={
                "evidenceUrl": "https://example.com/receipt.jpg"
            })
            if resp is not None and resp.status_code == 200:
                self.log("PASS", "Mark Settlement Paid (Owner)", f"Status: {resp.json()['data'].get('status', resp.json()['data'].get('order', {}).get('status', 'N/A'))}")
            else:
                self.log("FAIL", "Mark Settlement Paid (Owner)", f"Status: {resp.status_code} - {(resp.text if resp else '')}")

            # Agent confirms receipt
            resp = self.request('POST', f'/businesses/{bid}/wallets/settlements/{sid}/confirm', token=token)
            if resp is not None and resp.status_code == 200:
                self.log("PASS", "Confirm Settlement (Agent)", f"Status: {resp.json()['data'].get('status', resp.json()['data'].get('order', {}).get('status', 'N/A'))}")
            else:
                self.log("FAIL", "Confirm Settlement (Agent)", f"Status: {resp.status_code} - {(resp.text if resp else '')}")

    # ============================================
    # CHAT ENDPOINTS
    # ============================================

    def test_chat(self):
        self.section("7. CHAT ENDPOINTS")

        if 'agent' not in self.tokens or 'business_id' not in self.data or 'order_id' not in self.data:
            self.log("SKIP", "Chat tests", "Missing prerequisites")
            return

        token = self.tokens['agent']
        bid = self.data['business_id']
        oid = self.data['order_id']

        # Get chat thread for order
        resp = self.request('GET', f'/businesses/{bid}/chat/orders/{oid}', token=token)
        if resp is not None and resp.status_code == 200:
            thread = resp.json()['data']
            self.data['thread_id'] = thread['id']
            self.log("PASS", "Get Chat Thread", f"Thread: {thread['id'][:8]}...")
        else:
            self.log("FAIL", "Get Chat Thread", f"Status: {resp.status_code} - {(resp.text if resp else '')}")
            return

        tid = self.data['thread_id']

        # Send message
        import uuid
        resp = self.request('POST', f'/businesses/{bid}/chat/threads/{tid}/messages', token=token, idempotency=str(uuid.uuid4()), json={
            "content": "Test message from agent"
        })
        if resp is not None and resp.status_code == 201:
            self.log("PASS", "Send Chat Message", f"Message: {resp.json()['data']['content'][:30]}...")
        else:
            self.log("FAIL", "Send Chat Message", f"Status: {resp.status_code} - {(resp.text if resp else '')}")

        # Get messages
        resp = self.request('GET', f'/businesses/{bid}/chat/threads/{tid}/messages', token=token)
        if resp is not None and resp.status_code == 200:
            messages = resp.json()['data']
            self.log("PASS", "Get Chat Messages", f"Found: {len(messages)} message(s)")
        else:
            self.log("FAIL", "Get Chat Messages", f"Status: {resp.status_code}")

        # Mark as read
        resp = self.request('PATCH', f'/businesses/{bid}/chat/threads/{tid}/read', token=token)
        if resp is not None and resp.status_code == 200:
            self.log("PASS", "Mark Chat Read", "OK")
        else:
            self.log("FAIL", "Mark Chat Read", f"Status: {resp.status_code}")

        # Broadcast (Owner only)
        if 'owner' in self.tokens:
            resp = self.request('POST', f'/businesses/{bid}/chat/broadcast', token=self.tokens['owner'], idempotency=str(uuid.uuid4()), json={
                "title": "Test Broadcast",
                "content": "This is a test broadcast message"
            })
            if resp is not None and resp.status_code == 201:
                self.log("PASS", "Create Broadcast", f"Title: {resp.json()['data']['title']}")
            else:
                self.log("FAIL", "Create Broadcast", f"Status: {resp.status_code} - {(resp.text if resp else '')}")

            # List broadcasts
            resp = self.request('GET', f'/businesses/{bid}/chat/broadcast', token=token)
            if resp is not None and resp.status_code == 200:
                broadcasts = resp.json()['data']
                self.log("PASS", "List Broadcasts", f"Found: {len(broadcasts)} broadcast(s)")
            else:
                self.log("FAIL", "List Broadcasts", f"Status: {resp.status_code}")

    # ============================================
    # AGENT LANDING ENDPOINTS
    # ============================================

    def test_agent_landing(self):
        self.section("8. AGENT LANDING ENDPOINTS")

        if 'agent' not in self.tokens:
            self.log("SKIP", "Agent Landing tests", "No agent token")
            return

        token = self.tokens['agent']

        # Create landing
        import uuid
        slug = f"test-agent-{uuid.uuid4().hex[:8]}"
        resp = self.request('POST', '/agent-landings', token=token, idempotency=str(uuid.uuid4()), json={
            "slug": slug,
            "title": "Test Agent Landing",
            "bio": "This is a test landing page",
            "phone": "+5359876543",
            "whatsapp": "+5359876543"
        })
        if resp is not None and resp.status_code == 201:
            landing = resp.json()['data']
            self.data['landing_id'] = landing['id']
            self.data['landing_slug'] = slug
            self.log("PASS", "Create Agent Landing", f"Slug: {slug}")
        else:
            self.log("FAIL", "Create Agent Landing", f"Status: {resp.status_code} - {(resp.text if resp else '')}")
            return

        # Get my landings
        resp = self.request('GET', '/agent-landings/me', token=token)
        if resp is not None and resp.status_code == 200:
            landings = resp.json()['data']
            self.log("PASS", "Get My Landings", f"Found: {len(landings)} landing(s)")
        else:
            self.log("FAIL", "Get My Landings", f"Status: {resp.status_code}")

        # Get public landing
        resp = requests.get(f"{self.base_url}/api/v1/agent-landings/public/{slug}", timeout=5)
        if resp is not None and resp.status_code == 200:
            self.log("PASS", "Get Public Landing", f"Title: {resp.json()['data']['title']}")
        else:
            self.log("FAIL", "Get Public Landing", f"Status: {resp.status_code}")

        # Promote item
        if 'item_id' in self.data and 'business_id' in self.data:
            resp = self.request('POST', f'/agent-landings/{self.data["landing_id"]}/promote', token=token, idempotency=str(uuid.uuid4()), json={
                "itemId": self.data['item_id'],
                "businessId": self.data['business_id'],
                "isFeatured": True,
                "customTitle": "Featured Service",
                "customCopy": "Book now for special price!"
            })
            if resp is not None and resp.status_code == 201:
                self.data['promoted_item_id'] = resp.json()['data']['id']
                self.log("PASS", "Promote Item", f"Promoted: {resp.json()['data']['item']['name']}")
            else:
                self.log("FAIL", "Promote Item", f"Status: {resp.status_code} - {(resp.text if resp else '')}")

        # Create appointment from landing (public)
        from datetime import datetime, timedelta
        future_date = (datetime.now() + timedelta(days=1)).replace(hour=10, minute=0, second=0, microsecond=0).isoformat()
        resp = requests.post(f"{self.base_url}/api/v1/agent-landings/public/{slug}/appointments", json={
            "customerName": "Test Customer",
            "customerPhone": "+5359999999",
            "customerEmail": "test@example.com",
            "type": "SERVICE",
            "title": "Test Appointment",
            "description": "A test appointment",
            "scheduledAt": future_date,
            "durationMinutes": 60,
            "customerNotes": "Please confirm"
        }, timeout=5)
        if resp is not None and resp.status_code == 201:
            apt = resp.json()['data']
            self.data['appointment_id'] = apt['id']
            self.log("PASS", "Create Appointment", f"ID: {apt['id'][:8]}... Status: {apt['status']}")
        else:
            self.log("FAIL", "Create Appointment", f"Status: {resp.status_code} - {(resp.text if resp else '')}")

        # Get appointments (agent)
        resp = self.request('GET', '/agent-landings/appointments', token=token)
        if resp is not None and resp.status_code == 200:
            apts = resp.json()['data']
            self.log("PASS", "Get Appointments", f"Found: {len(apts)} appointment(s)")
        else:
            self.log("FAIL", "Get Appointments", f"Status: {resp.status_code}")

        # Confirm appointment
        if 'appointment_id' in self.data:
            aid = self.data['appointment_id']
            resp = self.request('POST', f'/agent-landings/appointments/{aid}/confirm', token=token)
            if resp is not None and resp.status_code == 200:
                self.log("PASS", "Confirm Appointment", f"Status: {resp.json()['data'].get('status', resp.json()['data'].get('order', {}).get('status', 'N/A'))}")
            else:
                self.log("FAIL", "Confirm Appointment", f"Status: {resp.status_code} - {(resp.text if resp else '')}")

            # Complete appointment
            resp = self.request('POST', f'/agent-landings/appointments/{aid}/complete', token=token)
            if resp is not None and resp.status_code == 200:
                self.log("PASS", "Complete Appointment", f"Status: {resp.json()['data'].get('status', resp.json()['data'].get('order', {}).get('status', 'N/A'))}")
            else:
                self.log("FAIL", "Complete Appointment", f"Status: {resp.status_code}")

        # Update landing
        if 'landing_id' in self.data:
            resp = self.request('PATCH', f'/agent-landings/{self.data["landing_id"]}', token=token, json={
                "bio": "Updated bio for testing"
            })
            if resp is not None and resp.status_code == 200:
                self.log("PASS", "Update Landing", "Bio updated")
            else:
                self.log("FAIL", "Update Landing", f"Status: {resp.status_code}")

        # Delete landing
        if 'landing_id' in self.data:
            resp = self.request('DELETE', f'/agent-landings/{self.data["landing_id"]}', token=token)
            if resp is not None and resp.status_code == 200:
                self.log("PASS", "Delete Landing", "Landing deleted")
            else:
                self.log("FAIL", "Delete Landing", f"Status: {resp.status_code}")

    # ============================================
    # STORAGE ENDPOINTS
    # ============================================

    def test_storage(self):
        self.section("9. STORAGE ENDPOINTS")

        if 'owner' not in self.tokens or 'business_id' not in self.data:
            self.log("SKIP", "Storage tests", "No owner token or business")
            return

        token = self.tokens['owner']
        bid = self.data['business_id']

        # Test image upload (create a small test image)
        try:
            from PIL import Image
            import io
            img = Image.new('RGB', (100, 100), color='red')
            buf = io.BytesIO()
            img.save(buf, format='PNG')
            buf.seek(0)
            
            resp = requests.post(
                f"{self.api_url}/businesses/{bid}/storage/upload-image",
                headers={"Authorization": f"Bearer {token}"},
                files={"file": ("test.png", buf, "image/png")},
                timeout=10
            )
            if resp.status_code == 201:
                self.log("PASS", "Upload Image", f"URL: {resp.json()['data']['url'][:50]}...")
            else:
                self.log("FAIL", "Upload Image", f"Status: {resp.status_code} - {resp.text[:100]}")
        except ImportError:
            self.log("SKIP", "Upload Image", "PIL not available")
        except Exception as e:
            self.log("FAIL", "Upload Image", str(e))

    # ============================================
    # PDF GENERATION
    # ============================================

    def test_pdf(self):
        self.section("10. PDF GENERATION")

        if 'owner' not in self.tokens or 'business_id' not in self.data or 'order_id' not in self.data:
            self.log("SKIP", "PDF tests", "Missing prerequisites")
            return

        token = self.tokens['owner']
        bid = self.data['business_id']
        oid = self.data['order_id']

        resp = self.request('POST', f'/businesses/{bid}/orders/{oid}/ticket/pdf', token=token)
        if resp is not None and resp.status_code == 200:
            pdf_url = resp.json()['data']['pdfUrl']
            self.log("PASS", "Generate Ticket PDF", f"URL: {pdf_url[:60]}...")
        else:
            self.log("FAIL", "Generate Ticket PDF", f"Status: {resp.status_code} - {(resp.text if resp else '')}")

    # ============================================
    # SUMMARY
    # ============================================

    def summary(self):
        self.section("SUMMARY")
        total = self.passed + self.failed + self.skipped
        print(f"\n  {GREEN}Passed:  {self.passed}{RESET}")
        print(f"  {RED}Failed:  {self.failed}{RESET}")
        print(f"  {YELLOW}Skipped: {self.skipped}{RESET}")
        print(f"  Total:   {total}")
        print(f"\n  Success rate: {self.passed}/{total - self.skipped} ({100 * self.passed // max(1, total - self.skipped)}%)")
        
        if self.failed > 0:
            print(f"\n{RED}Failed tests:{RESET}")
            for r in self.results:
                if r['status'] == 'FAIL':
                    print(f"  - {r['message']}: {r['details']}")

        return self.failed == 0

def main():
    parser = argparse.ArgumentParser(description='NEXORED Health Check & Endpoint Tests')
    parser.add_argument('--base-url', default='http://localhost:3010', help='Backend base URL')
    parser.add_argument('--pwa-url', default='http://localhost:3001', help='PWA base URL')
    args = parser.parse_args()

    print(f"\n{BOLD}NEXORED Test Suite{RESET}")
    print(f"Backend: {args.base_url}")
    print(f"PWA:     {args.pwa_url}")
    print(f"Time:    {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")

    runner = TestRunner(args.base_url, args.pwa_url)

    runner.check_services()
    runner.test_auth()
    runner.test_business()
    runner.test_items()
    runner.test_orders()
    runner.test_wallet()
    runner.test_chat()
    runner.test_agent_landing()
    runner.test_storage()
    runner.test_pdf()

    success = runner.summary()
    sys.exit(0 if success else 1)

if __name__ == '__main__':
    main()