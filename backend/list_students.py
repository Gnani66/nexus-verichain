import requests, json
r = requests.get("http://localhost:8000/student/list")
data = r.json()
for s in data.get("data", []):
    print(f"{s['name']:20} {s['email']:30} {s['verichain_id']:15} wallet={s['wallet_address']}  status={s['status']}  id={s['id'][:8]}")
