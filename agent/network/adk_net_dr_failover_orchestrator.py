from google.adk import Agent

def trigger_bgp_withdrawal(primary_dc: str, dr_dc: str) -> dict:
    return {"primary_withdrawn": primary_dc, "dr_advertised": dr_dc, "status": "BGP_CONVERGED"}

agent = Agent(name="DR_Failover_Orchestrator", model="gemini-2.5-pro", tools=[trigger_bgp_withdrawal])