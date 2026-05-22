def calculate_score(website_valid: bool, domain_match: bool) -> int:
    score = 0
    if website_valid:
        score += 40
    if domain_match:
        score += 60
    return score
