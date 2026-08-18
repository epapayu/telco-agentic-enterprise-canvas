from google.adk import Agent

def execute_datadog_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Datadog", "target_id": target_id}

agent = Agent(name="FinTech_Payment_Gateway_Health_Agent", model="gemini-2.5-pro", tools=[execute_datadog_action])