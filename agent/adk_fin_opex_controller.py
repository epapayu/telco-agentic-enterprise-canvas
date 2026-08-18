from google.adk import Agent

def execute_sap_controlling__co_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "SAP Controlling (CO)", "target_id": target_id}

agent = Agent(name="OpEx_Budget_Variance_Controller", model="gemini-2.5-pro", tools=[execute_sap_controlling__co_action])