from google.adk import Agent

def apply_istio_destination_rule(service_name: str, zone_affinity: str) -> dict:
    return {"service": service_name, "zone": zone_affinity, "status": "DESTINATION_RULE_APPLIED"}

agent = Agent(name="Mesh_Optimizer", model="gemini-2.5-pro", tools=[apply_istio_destination_rule])