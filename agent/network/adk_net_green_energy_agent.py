from google.adk import Agent

def set_radio_sleep_mode(site_id: str, sleep_level: str) -> dict:
    return {"site_id": site_id, "sleep_level": sleep_level, "status": "POWER_SAVING_ACTIVE"}

agent = Agent(name="Green_Energy_Manager", model="gemini-2.5-pro", tools=[set_radio_sleep_mode])