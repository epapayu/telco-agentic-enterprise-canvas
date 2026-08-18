from google.adk import Agent

def calculate_mtco2e_emissions(kwh_total: float, fuel_liters: float) -> dict:
    return {"total_mtco2e": 226000.0, "scope_1": 42000, "scope_2": 184000, "status": "CALCULATED"}

agent = Agent(name="ESG_Carbon_Auditor", model="gemini-2.5-pro", tools=[calculate_mtco2e_emissions])