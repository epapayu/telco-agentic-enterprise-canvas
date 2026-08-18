from google.adk import Agent

def request_smdp_profile(eid: str, imei: str) -> dict:
    return {"activation_code": f"LPA:1$smdp.telecom.com${eid[:12]}", "status": "RELEASED"}

agent = Agent(name="eSIM_Provisioner", model="gemini-2.5-pro", tools=[request_smdp_profile])