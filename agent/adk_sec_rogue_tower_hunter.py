from google.adk import Agent

def triangulate_rf_vectors(cell_anomalies: list) -> dict:
    return {"lat_long": "37.7749,-122.4194", "accuracy_meters": 8.5, "status": "LOCATED"}

agent = Agent(name="Rogue_Tower_Hunter", model="gemini-2.5-pro", tools=[triangulate_rf_vectors])