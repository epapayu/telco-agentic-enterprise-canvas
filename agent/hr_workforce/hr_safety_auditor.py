from google.adk import Agent, Tool, Runner

def lock_servicenow_dispatch(tech_id: str, reason: str) -> dict:
    return {"tech": tech_id, "dispatch_locked": True, "reason": reason, "status": "LOCKED"}

safety_agent = Agent(
    name="Safety_Auditor",
    model="gemini-2.5-pro",
    instruction="Audit field safety certifications and enforce dispatch lockouts.",
    tools=[lock_servicenow_dispatch]
)

runner = Runner(agent=safety_agent)