import random


def generate_vcn_id():
    number = random.randint(10000, 99999)
    return f"VCN-USER-{number}"
