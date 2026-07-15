from graph import graph


result = graph.invoke(
    {
        "message": "Find HCP",

        "hcp_name": "Dr Sharma"
    }
)


print(result)