from database import SessionLocal
from models import Interaction

import os
from dotenv import load_dotenv
from langchain_groq import ChatGroq


load_dotenv()


llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    api_key=os.getenv("GROQ_API_KEY"),
    temperature=0.3,
)



# ==============================
# Tool 1: Log HCP Interaction
# ==============================

def log_interaction(
    hcp_name: str,
    specialty: str,
    notes: str
):

    db = SessionLocal()

    try:

        interaction = Interaction(
            hcp_name=hcp_name,
            specialty=specialty,
            notes=notes
        )

        db.add(interaction)

        db.commit()

        db.refresh(interaction)


        return {
            "status": "success",
            "message": "Interaction saved successfully",
            "id": interaction.id
        }


    except Exception as e:

        db.rollback()

        return {
            "status": "error",
            "message": str(e)
        }


    finally:

        db.close()





# ==============================
# Tool 2: Search HCP
# ==============================

def search_hcp(name: str):

    db = SessionLocal()

    try:

        results = db.query(Interaction).filter(
            Interaction.hcp_name.ilike(f"%{name}%")
        ).all()



        if not results:

            return {
                "status": "not found",
                "message": "No HCP found"
            }



        data = []


        for item in results:

            data.append({

                "name": item.hcp_name,

                "specialty": item.specialty,

                "notes": item.notes,

                "date": str(item.created_at)

            })



        return {

            "status": "success",

            "data": data

        }



    except Exception as e:


        return {

            "status": "error",

            "message": str(e)

        }



    finally:

        db.close()





# ==============================
# Tool 3: AI Summary Generator
# ==============================

def generate_summary(notes: str):

    try:


        prompt = f"""
        Create a professional summary of this HCP interaction.

        Interaction Notes:
        {notes}

        Requirements:
        - Keep it short
        - Use professional healthcare CRM language
        - Mention important follow-up points
        """



        response = llm.invoke(prompt)



        return {

            "status": "success",

            "summary": response.content

        }



    except Exception as e:


        return {

            "status": "error",

            "message": str(e)

        }
        
        
# ==============================
# Tool 4: Follow-up Recommendation
# ==============================

def generate_followup(notes: str):

    try:

        prompt = f"""
        Analyze this HCP interaction and provide follow-up recommendations.

        Interaction Notes:
        {notes}

        Provide:
        - Next action
        - Follow-up timeline
        - Important points to discuss

        Keep it professional and concise.
        """


        response = llm.invoke(prompt)


        return {
            "status": "success",
            "recommendation": response.content
        }


    except Exception as e:

        return {
            "status": "error",
            "message": str(e)
        }        