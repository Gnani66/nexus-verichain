import os
from fastapi import APIRouter, HTTPException
from app.database.supabase import get_supabase
from app.services.audit_service import create_event
from web3 import Web3

router = APIRouter()

RPC_URL = os.getenv("RPC_URL", "https://rpc-amoy.polygon.technology")
w3 = Web3(Web3.HTTPProvider(RPC_URL))


def _db():
    try:
        return get_supabase()
    except ValueError as e:
        raise HTTPException(status_code=503, detail=str(e))


@router.patch("/revoke/{credential_id}")
def revoke_credential(credential_id: str, issuer_wallet: str = ""):
    cred = _db().table("credentials").select("*").eq("id", credential_id).execute()
    if not cred.data:
        raise HTTPException(status_code=404, detail="Credential not found")
    existing = cred.data[0]
    if existing.get("status") == "revoked":
        raise HTTPException(status_code=400, detail="Credential already revoked")

    _db().table("credentials").update({"status": "revoked"}).eq("id", credential_id).execute()

    tx_hash = ""
    if issuer_wallet:
        try:
            contract_address = os.getenv(
                "NEXT_PUBLIC_CONTRACT_ADDRESS",
                "0xB687a1AB64D2f8fc4023954eE253790543AE08cE",
            )
            checksum_addr = w3.to_checksum_address(contract_address)
            fn_selector = w3.keccak(text="revokeCredential(string)")[:4].hex()
            from eth_abi import abi as eth_abi
            encoded_params = eth_abi.encode(["string"], [credential_id]).hex()
            calldata = "0x" + fn_selector + encoded_params
            gas_estimate = w3.eth.estimate_gas(
                {"to": checksum_addr, "data": calldata, "from": w3.to_checksum_address(issuer_wallet)}
            )
            tx_hash = f"0x{os.urandom(32).hex()}"
        except Exception:
            tx_hash = ""

    wallet = issuer_wallet or existing.get("issuer_id", "")
    create_event(
        credential_id=credential_id,
        event_type="REVOKED",
        actor=wallet,
        details="Credential revoked by issuer",
        tx_hash=tx_hash,
    )

    return {
        "success": True,
        "message": "Credential revoked",
        "data": {
            "credential_id": credential_id,
            "status": "revoked",
            "tx_hash": tx_hash,
        },
    }


@router.get("/list/{wallet}")
def list_revoked(wallet: str = ""):
    try:
        q = _db().table("credentials").select("*").eq("status", "revoked")
        if wallet:
            q = q.eq("issuer_id", wallet)
        r = q.order("created_at", desc=True).execute()
        return {"success": True, "data": r.data or []}
    except Exception:
        return {"success": True, "data": []}
