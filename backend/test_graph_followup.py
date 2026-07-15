from graph import graph


result = graph.invoke(
    {
        "message": "Give follow up recommendation",

        "notes": "Discussed new medicine and follow up required with Dr Sharma"
    }
)


print(result)