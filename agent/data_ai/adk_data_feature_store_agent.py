from google.adk import Agent

def write_online_feature_vector(entity_id: str, features: dict) -> dict:
    return {"entity": entity_id, "latency_ms": 3.8, "status": "WRITTEN_TO_BIGTABLE"}

agent = Agent(name="Feature_Store_Manager", model="gemini-2.5-pro", tools=[write_online_feature_vector])