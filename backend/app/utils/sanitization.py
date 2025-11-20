"""
Input Sanitization Utilities

Functions for sanitizing user input to prevent XSS and injection attacks.
"""

import html
from typing import Optional


def sanitize_html(text: Optional[str]) -> Optional[str]:
    """
    Sanitize HTML content by escaping HTML entities.

    This prevents XSS attacks by converting special characters
    to their HTML entity equivalents:
    - < becomes &lt;
    - > becomes &gt;
    - & becomes &amp;
    - " becomes &quot;
    - ' becomes &#x27;

    Args:
        text: Text to sanitize (may contain HTML)

    Returns:
        Sanitized text with HTML entities escaped, or None if input is None
    """
    if text is None:
        return None
    return html.escape(text, quote=True)


def sanitize_text_input(text: str, max_length: Optional[int] = None) -> str:
    """
    Sanitize general text input by stripping whitespace and escaping HTML.

    Args:
        text: Text to sanitize
        max_length: Optional maximum length to truncate to

    Returns:
        Sanitized text
    """
    # Strip leading/trailing whitespace
    sanitized = text.strip()

    # Escape HTML entities
    sanitized = html.escape(sanitized, quote=True)

    # Truncate if needed
    if max_length and len(sanitized) > max_length:
        sanitized = sanitized[:max_length]

    return sanitized
