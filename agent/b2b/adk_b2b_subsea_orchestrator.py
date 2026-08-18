from google.adk import Agent

def reconfigure_slte_transponder(cable_system: str, capacity_gbps: int) -> dict:
    return {"cable": cable_system, "new_capacity_gbps": capacity_gbps, "status": "OPTICAL_WAVE_ACTIVE"}

agent = Agent(name="Subsea_Orchestrator", model="gemini-2.5-pro", tools=[reconfigure_slte_transponder])