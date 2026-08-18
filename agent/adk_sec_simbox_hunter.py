from google.adk import Agent

def execute_subex_roc_fraud_engine_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Subex ROC Fraud Engine", "target_id": target_id}

agent = Agent(name="SIM_Box___Grey_Route_Hunter", model="gemini-2.5-pro", tools=[execute_subex_roc_fraud_engine_action])