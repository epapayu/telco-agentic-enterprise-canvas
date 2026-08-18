from google.adk import Agent, Tool, Runner

def compute_google_maps_route(tech_location: str, site_location: str) -> dict:
    return {"travel_time_min": 18, "distance_km": 12.4, "status": "ROUTE_OPTIMIZED"}

dispatch_agent = Agent(
    name="Field_Dispatch_Optimizer",
    model="gemini-2.5-pro",
    instruction="Optimize field technician dispatch and drive routes.",
    tools=[compute_google_maps_route]
)

runner = Runner(agent=dispatch_agent)