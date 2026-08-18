from google.adk import Agent

def predict_default_probability(account_id: str) -> dict:
    return {"account": account_id, "default_prob": 0.88, "recommendation": "LEGAL_DEMAND_LETTER"}

agent = Agent(name="Credit_Risk_Analyst", model="gemini-2.5-pro", tools=[predict_default_probability])