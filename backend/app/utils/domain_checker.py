from urllib.parse import urlparse


def compare_domain(website: str, email: str) -> bool:
    site = urlparse(website).netloc.replace("www.", "")
    email_domain = email.split("@")[1] if "@" in email else ""
    return site.endswith(email_domain)
