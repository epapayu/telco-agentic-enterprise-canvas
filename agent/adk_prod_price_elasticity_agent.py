from google.adk import Agent

def run_monte_carlo_simulation(price_usd: float) -> dict:
    return {"downgrade_risk_subscribers": 42000, "arpu_dilution_usd": 1260000.0}

agent = Agent(name="Elasticity_Agent", model="gemini-2.5-pro", tools=[run_monte_carlo_simulation])