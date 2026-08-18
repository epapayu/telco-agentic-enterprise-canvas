from google.adk import Agent

def analyze_topup_history(msisdn: str) -> dict:
    return {"consistency_score": 0.95, "avg_monthly_spend": 55.0}

agent = Agent(name="Credit_Evaluator", model="gemini-2.5-pro", tools=[analyze_topup_history])