from google.adk import Agent

def calculate_gis_fiber_distance(postcode: str) -> dict:
    return {"distance_meters": 450, "estimated_capex_usd": 68000.0}

agent = Agent(name="CPQ_Architect", model="gemini-2.5-pro", tools=[calculate_gis_fiber_distance])