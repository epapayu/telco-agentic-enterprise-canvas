from google.adk import Agent

def execute_sinch_smpp_gateway_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Sinch SMPP Gateway", "target_id": target_id}

agent = Agent(name="Wholesale_A2P_SMS_Rating___Anti_Spam_Agent", model="gemini-2.5-pro", tools=[execute_sinch_smpp_gateway_action])