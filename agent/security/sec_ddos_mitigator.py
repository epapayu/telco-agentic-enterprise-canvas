from google.adk import Agent, Tool, Runner

def push_bgp_flowspec_rule(target_ip: str, rule: str) -> dict:
    return {"target_ip": target_ip, "flowspec_rule": rule, "status": "PUSHED_TO_TIER1_PEERS"}

ddos_agent = Agent(
    name="DDoS_Mitigator",
    model="gemini-2.5-pro",
    instruction="Mitigate volumetric DDoS attacks using BGP Flowspec.",
    tools=[push_bgp_flowspec_rule]
)

runner = Runner(agent=ddos_agent)