from google.adk import Agent

def reallocate_cbrs_channel(network_id: str, new_channel_mhz: int) -> dict:
    return {"network_id": network_id, "granted_channel_mhz": new_channel_mhz, "status": "SAS_GRANTED"}

agent = Agent(name="Private_5G_Monitor", model="gemini-2.5-pro", tools=[reallocate_cbrs_channel])