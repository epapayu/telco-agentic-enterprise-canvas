from google.adk import Agent

def deploy_edge_upf(location: str, snssai: str) -> dict:
    return {"upf_pod": "upf-edge-01", "status": "DEPLOYED", "snssai": snssai}

agent = Agent(name="Slice_Orchestrator", model="gemini-2.5-pro", tools=[deploy_edge_upf])