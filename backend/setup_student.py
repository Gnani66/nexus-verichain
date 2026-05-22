import requests, json, hashlib
from eth_account import Account

BASE = "http://localhost:8000"

# 1. Generate embedded wallet for gnanesh
EMAIL = "gnaneshmv99@gmail.com"
SECRET = "verichain-demo-secret-2026"
seed = hashlib.sha256(f"{EMAIL}:{SECRET}".encode()).hexdigest()
account = Account.from_key(seed)
wallet_address = account.address
private_key = account.key.hex()

print(f"=== Embedded Wallet ===")
print(f"Email:           {EMAIL}")
print(f"Wallet Address:  {wallet_address}")
print(f"Private Key:     {private_key}")
print()

# 2. Look up user
r = requests.get(f"{BASE}/user/search", params={"email": EMAIL})
if r.status_code == 200:
    user = r.json()["data"]
    uid = user["id"]
    print(f"User ID: {uid}")
    print(f"VCN ID:  {user.get('verichain_id')}")
    
    # Update wallet_address directly via API - we need to use the backend's supabase
    # Actually let me write to supabase directly from here
    import os
    os.environ["SUPABASE_URL"] = "https://fbyootcndkdahawpzpfe.supabase.co"  # Replace with your real URL
    os.environ["SUPABASE_KEY"] = "YOUR_SUPABASE_SERVICE_ROLE_KEY_HERE"  # Replace with env var
    sys.path.insert(0, ".")
    from app.database.supabase import get_supabase
    db = get_supabase()
    
    db.table("users").update({"wallet_address": wallet_address}).eq("id", uid).execute()
    
    try:
        db.table("wallet_keystore").insert({
            "email": EMAIL,
            "wallet_address": wallet_address,
            "encrypted_key": private_key,
        }).execute()
        print("Wallet keystore entry created.")
    except Exception as e:
        print(f"Keystore note: {e}")
    
    # Generate invite token
    r2 = requests.post(f"{BASE}/user/invite/{uid}")
    if r2.status_code == 200:
        token = r2.json()["token"]
        print(f"\n=== Activation Link ===")
        print(f"http://localhost:3000/activate/{token}")
        print(f"\n=== Demo Password (set during activation) ===")
        print(f"Student can set any password they want at the activation page.")
        print(f"\n=== Wallet Private Key (for MetaMask import) ===")
        print(f"Private Key: {private_key}")
    else:
        print(f"Invite error: {r2.text}")
else:
    print(f"User lookup error: {r.status_code} {r.text}")

# 7. Check credentials
r3 = requests.get(f"{BASE}/credential/search?credential_id=none")
print(f"\nCredentials check: {r3.status_code}")
