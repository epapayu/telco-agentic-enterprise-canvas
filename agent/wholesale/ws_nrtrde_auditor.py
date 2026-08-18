from google.adk import Agent, Tool, Runner

def send_map_cancel_location(imsi: str, visited_mcc_mnc: str) -> dict:
    return {"imsi": imsi, "visited_network": visited_mcc_mnc, "status": "ROAMING_BLOCKED"}

nrtrde_agent = Agent(
    name="NRTRDE_Auditor",
    model="gemini-2.5-pro",
    instruction="Audit NRTRDE roaming streams and block high-velocity fraud.",
    tools=[send_map_cancel_location]
)

runner = Runner(agent=nrtrde_agent)