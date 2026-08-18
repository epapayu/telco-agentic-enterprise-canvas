from google.adk import Agent, Tool, Runner

def deploy_fortimanager_node(site_id: str, sase_profile: str) -> dict:
    return {"site_id": site_id, "ztp_status": "PROVISIONED", "ipsec_active": True}

sdwan_agent = Agent(
    name="B2B_SDWAN_Provisioner",
    model="gemini-2.5-pro",
    instruction="Orchestrate zero-touch SD-WAN edge node deployments.",
    tools=[deploy_fortimanager_node]
)

runner = Runner(agent=sdwan_agent)