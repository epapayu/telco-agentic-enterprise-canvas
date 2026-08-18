from google.adk import Agent

def deploy_mvno_upf_container(mvno_name: str, capacity_gbps: int) -> dict:
    return {"mvno": mvno_name, "allocated_gbps": capacity_gbps, "status": "UPF_DEPLOYED"}

agent = Agent(name="MVNO_Provisioner", model="gemini-2.5-pro", tools=[deploy_mvno_upf_container])