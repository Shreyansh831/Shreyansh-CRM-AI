from graph import graph


result = graph.invoke(
    {
        "message": "Generate summary",

        "notes": "Discussed new medicine and follow up required with Dr Sharma"
    }
)


print(result)