from google.adk import Agent

def execute_amdocs_ocs_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Amdocs OCS", "target_id": target_id}

agent = Agent(name="Prepaid_Emergency_Micro_Loan_Advisor", model="gemini-2.5-pro", tools=[execute_amdocs_ocs_action])