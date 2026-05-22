import os
from web3 import Web3

RPC_URL = os.getenv("RPC_URL", "https://rpc-amoy.polygon.technology")
w3 = Web3(Web3.HTTPProvider(RPC_URL))


def verify_credential_on_chain(credential_id: str) -> dict:
    try:
        from eth_abi import abi as eth_abi
        contract_address = os.getenv("NEXT_PUBLIC_CONTRACT_ADDRESS", "0xB687a1AB64D2f8fc4023954eE253790543AE08cE")
        checksum_addr = w3.to_checksum_address(contract_address)
        fn_selector = w3.keccak(text="verifyCredential(string)")[:4].hex()
        encoded_params = eth_abi.encode(["string"], [credential_id]).hex()
        calldata = "0x" + fn_selector + encoded_params
        result = w3.eth.call({"to": checksum_addr, "data": calldata})
        decoded = eth_abi.decode(["bool", "bool", "(string,string,string,address,address,uint256)"], result)
        cred = decoded[2]
        return {
            "verified": decoded[0],
            "revoked": decoded[1],
            "credential_hash": cred[0],
            "metadata_cid": cred[1],
            "id": cred[2],
            "owner": cred[3],
            "issuer": cred[4],
            "timestamp": cred[5],
        }
    except Exception:
        return {"verified": False, "revoked": False, "error": "Failed to verify on-chain"}
