import os
from dotenv import load_dotenv

from langgraph.graph import StateGraph, END
from langchain_groq import ChatGroq

from state import CRMState

from tools import (
    log_interaction,
    search_hcp,
    generate_summary,
    generate_followup
)


load_dotenv()


llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    api_key=os.getenv("GROQ_API_KEY"),
    temperature=0.3,
)



# =========================
# Router Node
# =========================

def router_node(state: CRMState):

    message = state["message"].lower()


    if (
        "save" in message
        or "log" in message
        or "add interaction" in message
    ):
        return {
            "next": "log_interaction"
        }


    elif (
        "search" in message
        or "find" in message
        or "get" in message
    ):
        return {
            "next": "search_hcp"
        }


    elif (
        "summary" in message
        or "summarize" in message
    ):
        return {
            "next": "summary"
        }


    elif (
        "follow" in message
        or "recommend" in message
        or "next action" in message
    ):
        return {
            "next": "followup"
        }


    return {
        "next": "ai"
    }




# =========================
# AI Node
# =========================

def ai_node(state: CRMState):

    response = llm.invoke(
        state["message"]
    )

    return {
        "response": response.content
    }





# =========================
# Log Node
# =========================

def log_interaction_node(state: CRMState):

    result = log_interaction(
        state["hcp_name"],
        state["specialty"],
        state["notes"]
    )

    return {
        "response": str(result)
    }





# =========================
# Search Node
# =========================

def search_hcp_node(state: CRMState):

    result = search_hcp(
        state["hcp_name"]
    )

    return {
        "response": str(result)
    }





# =========================
# Summary Node
# =========================

def summary_node(state: CRMState):

    result = generate_summary(
        state["notes"]
    )

    return {
        "response": str(result)
    }





# =========================
# Follow-up Node
# =========================

def followup_node(state: CRMState):

    result = generate_followup(
        state["notes"]
    )

    return {
        "response": str(result)
    }





# =========================
# Graph Build
# =========================

builder = StateGraph(CRMState)


builder.add_node("router", router_node)

builder.add_node("ai", ai_node)

builder.add_node(
    "log_interaction",
    log_interaction_node
)

builder.add_node(
    "search_hcp",
    search_hcp_node
)

builder.add_node(
    "summary",
    summary_node
)

builder.add_node(
    "followup",
    followup_node
)



builder.set_entry_point("router")



builder.add_conditional_edges(
    "router",
    lambda state: state["next"],
    {
        "ai": "ai",
        "log_interaction": "log_interaction",
        "search_hcp": "search_hcp",
        "summary": "summary",
        "followup": "followup"
    }
)



builder.add_edge("ai", END)

builder.add_edge("log_interaction", END)

builder.add_edge("search_hcp", END)

builder.add_edge("summary", END)

builder.add_edge("followup", END)



graph = builder.compile()