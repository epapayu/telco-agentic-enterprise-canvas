from google.adk import Agent

def execute_salesforce_digital_commerce_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Salesforce Digital Commerce", "target_id": target_id}

agent = Agent(name="Cart_Abandonment_Recovery_Agent", model="gemini-2.5-pro", tools=[execute_salesforce_digital_commerce_action])