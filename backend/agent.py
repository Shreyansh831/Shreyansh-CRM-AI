from graph import graph


def ask_ai(
    message: str,
    hcp_name: str = "",
    specialty: str = "",
    notes: str = ""
):

    result = graph.invoke(
        {
            "message": message,

            "hcp_name": hcp_name,

            "specialty": specialty,

            "notes": notes
        }
    )


    return result["response"]