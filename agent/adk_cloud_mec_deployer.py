from google.adk import Agent

def allocate_nvidia_mig_slice(node_id: str, profile: str) -> dict:
    return {"node": node_id, "mig_profile": profile, "status": "GPU_SLICED"}

agent = Agent(name="MEC_Deployer", model="gemini-2.5-pro", tools=[allocate_nvidia_mig_slice])