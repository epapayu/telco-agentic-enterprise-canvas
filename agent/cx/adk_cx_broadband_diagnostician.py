from google.adk import Agent

def reconfigure_wifi_channel(cpe_mac: str, target_channel: int) -> dict:
    return {"cpe_mac": cpe_mac, "status": "CHANNEL_UPDATED", "new_channel": target_channel}

agent = Agent(name="Wi-Fi_Diagnostician", model="gemini-2.5-pro", tools=[reconfigure_wifi_channel])