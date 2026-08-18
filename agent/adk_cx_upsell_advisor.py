from google.adk import Agent

def execute_cdp_household_graph_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "CDP Household Graph", "target_id": target_id}

agent = Agent(name="Family_Plan_Upsell_Advisor", model="gemini-2.5-pro", tools=[execute_cdp_household_graph_action])