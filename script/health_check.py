#!/usr/bin/env python3
"""
NEXORED Quick Health Check
Verifies all services are running and healthy

Usage:
    python3 script/health_check.py
"""

import sys
import subprocess
import requests

GREEN = "\033[92m"
RED = "\033[91m"
YELLOW = "\033[93m"
RESET = "\033[0m"
BOLD = "\033[1m"

def check(name, func):
    try:
        ok, msg = func()
        if ok:
            print(f"  {GREEN}✅{RESET} {name}: {msg}")
            return True
        else:
            print(f"  {RED}❌{RESET} {name}: {msg}")
            return False
    except Exception as e:
        print(f"  {RED}❌{RESET} {name}: {e}")
        return False

def check_postgres():
    result = subprocess.run(
        ["docker", "exec", "nexored-postgres", "pg_isready", "-U", "nexored", "-d", "nexored"],
        capture_output=True, text=True, timeout=5
    )
    return result.returncode == 0, "Ready" if result.returncode == 0 else result.stderr

def check_redis():
    result = subprocess.run(
        ["docker", "exec", "nexored-redis", "redis-cli", "ping"],
        capture_output=True, text=True, timeout=5
    )
    return "PONG" in result.stdout, result.stdout.strip() or result.stderr.strip()

def check_rustfs():
    try:
        resp = requests.get("http://localhost:9002/minio/health/live", timeout=5)
        return resp.status_code == 200, f"HTTP {resp.status_code}"
    except Exception as e:
        return False, str(e)

def check_backend():
    try:
        resp = requests.get("http://localhost:3010/api/v1/health", timeout=5)
        return resp.status_code == 200, f"HTTP {resp.status_code}"
    except Exception as e:
        return False, str(e)

def check_pwa():
    try:
        resp = requests.get("http://localhost:3001/manifest.json", timeout=15)
        return resp.status_code == 200, f"HTTP {resp.status_code}"
    except Exception as e:
        return False, str(e)

def check_rustfs_console():
    try:
        resp = requests.get("http://localhost:9003", timeout=5)
        return resp.status_code in [200, 301, 302, 401, 403], f"HTTP {resp.status_code}"
    except Exception as e:
        return False, str(e)

def main():
    print(f"\n{BOLD}NEXORED Health Check{RESET}")
    print(f"Time: {__import__('datetime').datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n")

    results = []
    results.append(check("PostgreSQL", check_postgres))
    results.append(check("Redis", check_redis))
    results.append(check("RustFS S3 API", check_rustfs))
    results.append(check("RustFS Console", check_rustfs_console))
    results.append(check("Backend API", check_backend))
    results.append(check("PWA Client", check_pwa))

    print(f"\n{'='*40}")
    passed = sum(results)
    total = len(results)
    if passed == total:
        print(f"{GREEN}All {total} services are healthy! ✅{RESET}")
    else:
        print(f"{RED}{passed}/{total} services healthy{RESET}")
        print(f"\nTo start services:")
        print(f"  docker compose up -d postgres redis rustfs")
        print(f"  cd legacy/nestjs-backend && pnpm start:dev")
        print(f"  cd apps/pwa-client && pnpm dev")

    sys.exit(0 if passed == total else 1)

if __name__ == '__main__':
    main()
SCHEMA_EOF
chmod +x /home/yonerloy/my_projects/nexored/script/health_check.py