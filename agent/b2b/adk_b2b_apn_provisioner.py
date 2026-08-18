from google.adk import Agent

def create_smf_dnn_entry(apn_name: str, subnet: str) -> dict:
    return {"apn": apn_name, "subnet": subnet, "status": "SMF_CONFIGURED"}

agent = Agent(name="APN_Provisioner", model="gemini-2.5-pro", tools=[create_smf_dnn_entry])