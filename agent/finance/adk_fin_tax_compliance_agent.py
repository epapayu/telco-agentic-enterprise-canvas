from google.adk import Agent

def disburse_tax_remittance(jurisdictions: int, total_usd: float) -> dict:
    return {"jurisdictions_count": jurisdictions, "amount_usd": total_usd, "status": "REMITTED"}

agent = Agent(name="Tax_Compliance_Agent", model="gemini-2.5-pro", tools=[disburse_tax_remittance])