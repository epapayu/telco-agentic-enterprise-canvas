from google.adk import Agent

def configure_edrx_timers(count: int, edrx_val: str) -> dict:
    return {"configured_count": count, "edrx_val": edrx_val, "status": "PROVISIONED"}

agent = Agent(name="NBIoT_Provisioner", model="gemini-2.5-pro", tools=[configure_edrx_timers])