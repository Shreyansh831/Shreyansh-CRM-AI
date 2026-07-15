from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from agent import ask_ai


app = FastAPI(title="AI First CRM API")


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



class ChatRequest(BaseModel):

    message: str

    hcp_name: str = ""

    specialty: str = ""

    notes: str = ""



@app.get("/")
def home():

    return {
        "message": "AI First CRM Backend Running"
    }



@app.post("/chat")
def chat(req: ChatRequest):

    reply = ask_ai(
        message=req.message,
        hcp_name=req.hcp_name,
        specialty=req.specialty,
        notes=req.notes
    )


    return {
        "reply": reply
    }