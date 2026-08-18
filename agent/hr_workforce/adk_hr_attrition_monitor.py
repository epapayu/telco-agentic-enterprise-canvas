from google.adk import Agent

def audit_work_pattern_analytics(department: str) -> dict:
    return {"department": department, "risk_teams": 3, "recommendation": "MANDATORY_PTO", "status": "FLAGGED"}

agent = Agent(name="Attrition_Monitor", model="gemini-2.5-pro", tools=[audit_work_pattern_analytics])