"""
URL Helper Utilities

Shared utility functions for URL building and manipulation.
"""

from typing import Optional
from fastapi import Request
from app.config import settings


def build_profile_picture_url(request: Request, filename: str | None) -> str | None:
    """
    Build full URL for profile picture using configured base URL.

    Uses settings.base_url instead of request.base_url to prevent
    Host header manipulation attacks.

    Args:
        request: FastAPI request object (unused, kept for compatibility)
        filename: Profile picture filename

    Returns:
        Full URL to profile picture or None if no filename
    """
    if not filename:
        return None
    # Use configured base URL instead of request.base_url for security
    base_url = settings.base_url.rstrip("/")
    return f"{base_url}/api/v1/users/profile-picture/{filename}"
