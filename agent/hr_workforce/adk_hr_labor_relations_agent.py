from google.adk import Agent

def model_union_wage_proposal(wage_pct: float, employees: int) -> dict:
    return {"wage_pct": wage_pct, "annual_opex_usd": 42000000.0, "status": "MODELED"}

agent = Agent(name="Labor_Relations_Agent", model="gemini-2.5-pro", tools=[model_union_wage_proposal])