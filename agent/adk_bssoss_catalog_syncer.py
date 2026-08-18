from google.adk import Agent

def push_oss_service_catalog(spec_id: str) -> dict:
    return {"spec_id": spec_id, "status": "SYNCED_TO_ERICSSON_OSS"}

agent = Agent(name="Catalog_Syncer", model="gemini-2.5-pro", tools=[push_oss_service_catalog])