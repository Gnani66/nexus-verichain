def detect_placeholders(text: str) -> list[str]:
    import re
    return re.findall(r"\{\{(\w+)\}\}", text)


def apply_mapping(template_text: str, mapping: dict[str, str]) -> str:
    result = template_text
    for key, value in mapping.items():
        result = result.replace("{{" + key + "}}", value)
    return result
