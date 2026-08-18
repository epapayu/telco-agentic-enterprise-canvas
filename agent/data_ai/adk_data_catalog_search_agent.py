from google.adk import Agent

def search_dataplex_catalog_semantic(query: str) -> dict:
    return {"query": query, "found_table": "telecom_analytics.cell_tower_churn_v2", "status": "DISCOVERED"}

agent = Agent(name="Catalog_Search_Agent", model="gemini-2.5-pro", tools=[search_dataplex_catalog_semantic])