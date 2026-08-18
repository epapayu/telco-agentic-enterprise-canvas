from google.adk import Agent

def execute_amdocs_billing_system_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Amdocs Billing System", "target_id": target_id}

agent = Agent(name="Conversational_Bill_Explainer", model="gemini-2.5-pro", tools=[execute_amdocs_billing_system_action])