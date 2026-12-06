from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field


ActionType = Literal[
    "police_dispatch",
    "road_repair",
    "traffic_diversion",
    "emergency_protocol",
]


class AuthorityActionCreate(BaseModel):
    action_type: ActionType
    location: str = Field(min_length=2, max_length=200)
    notes: str | None = Field(default=None, max_length=1000)


class AuthorityActionResponse(AuthorityActionCreate):
    id: int
    status: str
    external_dispatch_enabled: bool
    created_at: datetime

    class Config:
        from_attributes = True
