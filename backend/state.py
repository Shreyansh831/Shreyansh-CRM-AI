from typing import TypedDict, Optional


class CRMState(TypedDict, total=False):

    message: str

    response: str

    hcp_name: Optional[str]

    specialty: Optional[str]

    notes: Optional[str]