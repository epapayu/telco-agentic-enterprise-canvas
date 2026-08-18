from google.adk import Agent

def score_sim_swap_risk(ip_address: str, geo_location: str) -> dict:
    return {"risk_score": 0.92, "recommendation": "REQUIRE_BIOMETRIC_CHECK"}

agent = Agent(name="SIM_Fraud_Shield", model="gemini-2.5-pro", tools=[score_sim_swap_risk])