from google.adk import Agent

def query_gis_fiber_serviceability(postcode: str) -> dict:
    return {"xgs_pon_active": True, "max_speed_mbps": 5000}

agent = Agent(name="Fiber_Packager", model="gemini-2.5-pro", tools=[query_gis_fiber_serviceability])