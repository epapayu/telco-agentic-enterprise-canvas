from google.adk import Agent

def calculate_revshare_split(sale_amount_usd: float) -> dict:
    return {"vendor_70pct_usd": sale_amount_usd * 0.70, "telco_30pct_usd": sale_amount_usd * 0.30, "status": "SPLIT_CALCULATED"}

agent = Agent(name="RevShare_Settler", model="gemini-2.5-pro", tools=[calculate_revshare_split])