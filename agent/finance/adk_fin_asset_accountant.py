from google.adk import Agent

def post_gl_journal_entry(asset_id: str, monthly_usd: float) -> dict:
    return {"asset": asset_id, "debit_amount_usd": monthly_usd, "status": "GL_POSTED"}

agent = Agent(name="Asset_Accountant", model="gemini-2.5-pro", tools=[post_gl_journal_entry])