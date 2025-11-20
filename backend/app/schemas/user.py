"""User API Schemas"""

from datetime import datetime
from typing import Optional
from pydantic import BaseModel, EmailStr, Field, ConfigDict
from app.core.models import User


class UserBase(BaseModel):
    """Base user schema with common fields."""

    email: EmailStr
    name: str = Field(..., min_length=1, max_length=100)


class UserCreate(UserBase):
    """Schema for user registration."""

    password: str = Field(..., min_length=8, max_length=100)


class UserUpdate(BaseModel):
    """Schema for user profile updates."""

    name: str | None = Field(None, min_length=1, max_length=100)
    email: EmailStr | None = None


class UserResponse(UserBase):
    """Schema for user data in responses."""

    model_config = ConfigDict(from_attributes=True, populate_by_name=True)

    id: str
    profile_picture_url: Optional[str] = Field(None, serialization_alias="profilePictureUrl")
    created_at: datetime
    updated_at: datetime

    @classmethod
    def from_user(cls, user: "User") -> "UserResponse":
        """Create UserResponse from User domain model."""
        return cls(
            id=user.id,
            email=user.email,
            name=user.name,
            profile_picture_url=user.profile_picture,
            created_at=user.created_at,
            updated_at=user.updated_at,
        )
