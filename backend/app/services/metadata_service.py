from datetime import datetime


def generate_metadata(student: str, credential: str, issuer: str, certificate_cid: str, verichain_id: str = "", wallet_address: str = "") -> dict:
    return {
        "student": student,
        "credential": credential,
        "issuer": issuer,
        "certificate": f"ipfs://{certificate_cid}",
        "verichain_id": verichain_id,
        "wallet_address": wallet_address,
        "issued_at": str(datetime.now()),
    }
