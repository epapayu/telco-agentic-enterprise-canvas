from google.adk import Agent, Tool, Runner

def calculate_nbo_score(customer_id: str) -> dict:
    return {"customer_id": customer_id, "recommended_offer": "iPhone 16 Pro + 5G Ultra", "nbo_score": 0.92}

nbo_agent = Agent(
    name="NBO_Orchestrator",
    model="gemini-2.5-pro",
    instruction="Generate hyper-personalized next-best-offer recommendations.",
    tools=[calculate_nbo_score]
)

runner = Runner(agent=nbo_agent)