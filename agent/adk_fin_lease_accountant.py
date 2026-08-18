from google.adk import Agent

def calculate_rou_asset_pv(monthly_rent: float, term_years: int) -> dict:
    return {"pv_rou_asset_usd": 245000.0, "discount_rate_pct": 5.5, "status": "SCHEDULE_CALCULATED"}

agent = Agent(name="Lease_Accountant", model="gemini-2.5-pro", tools=[calculate_rou_asset_pv])