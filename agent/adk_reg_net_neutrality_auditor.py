from google.adk import Agent

def sample_dpi_traffic_metrics(ott_services: list) -> dict:
    return {"tested_services": ott_services, "throttling_detected": False, "status": "COMPLIANT"}

agent = Agent(name="Net_Neutrality_Auditor", model="gemini-2.5-pro", tools=[sample_dpi_traffic_metrics])