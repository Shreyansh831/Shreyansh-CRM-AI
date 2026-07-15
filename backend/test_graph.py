from graph import graph


result = graph.invoke(
    {
        "message": "Save interaction",

        "hcp_name": "Dr Sharma",

        "specialty": "Cardiologist",

        "notes": "Discussed new medicine and follow up"
    }
)


print(result)