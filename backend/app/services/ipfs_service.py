import requests
import os
from dotenv import load_dotenv

load_dotenv()

JWT = os.getenv("PINATA_JWT")


def upload_file_to_ipfs(filepath: str) -> dict:
    url = "https://api.pinata.cloud/pinning/pinFileToIPFS"
    headers = {"Authorization": f"Bearer {JWT}"}
    with open(filepath, "rb") as file:
        response = requests.post(url, files={"file": file}, headers=headers)
    response.raise_for_status()
    return response.json()


def upload_json_to_ipfs(metadata: dict) -> dict:
    url = "https://api.pinata.cloud/pinning/pinJSONToIPFS"
    headers = {"Authorization": f"Bearer {JWT}"}
    response = requests.post(url, json=metadata, headers=headers)
    response.raise_for_status()
    return response.json()
