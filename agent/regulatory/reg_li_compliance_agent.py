from google.adk import Agent, Tool, Runner

def provision_etsi_li_tap(target_msisdn: str, etsi_spec: str) -> dict:
    return {"msisdn": target_msisdn, "spec": etsi_spec, "status": "ETSI_TAP_PROVISIONED"}

li_agent = Agent(
    name="LI_Compliance_Orchestrator",
    model="gemini-2.5-pro",
    instruction="Orchestrate lawful interception target provisioning.",
    tools=[provision_etsi_li_tap]
)

runner = Runner(agent=li_agent)