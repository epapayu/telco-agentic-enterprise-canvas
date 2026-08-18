from google.adk import Agent

def execute_hlr_hss_attach_stream_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "HLR/HSS Attach Stream", "target_id": target_id}

agent = Agent(name="Global_Roaming_Travel_Assistant", model="gemini-2.5-pro", tools=[execute_hlr_hss_attach_stream_action])