from app.services.website_service import validate_website
from app.utils.domain_checker import compare_domain
from app.utils.trust_score import calculate_score


def run_trust_engine(website: str, email: str) -> dict:
    website_valid = validate_website(website)
    domain_match = compare_domain(website, email)
    score = calculate_score(website_valid, domain_match)

    return {
        "website_valid": website_valid,
        "domain_match": domain_match,
        "score": score,
    }
