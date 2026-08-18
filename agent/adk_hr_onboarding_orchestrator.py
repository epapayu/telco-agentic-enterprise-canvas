from google.adk import Agent

def create_okta_sso_account(employee_id: str, email: str) -> dict:
    return {"employee": employee_id, "okta_id": "okta-9901", "status": "PROVISIONED"}

agent = Agent(name="Onboarding_Orchestrator", model="gemini-2.5-pro", tools=[create_okta_sso_account])