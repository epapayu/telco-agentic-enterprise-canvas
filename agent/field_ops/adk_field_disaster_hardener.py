from google.adk import Agent

def overlay_hurricane_path_gis(storm_id: str) -> dict:
    return {"storm": storm_id, "sites_at_risk": 400, "status": "WORK_ORDERS_CREATED"}

agent = Agent(name="Disaster_Hardener", model="gemini-2.5-pro", tools=[overlay_hurricane_path_gis])