from google.adk import Agent

def instantiate_green_vnf(package_version: str) -> dict:
    return {"instance_id": "vnf-green-99", "status": "INSTANTIATED_HEALTHY"}

agent = Agent(name="VNF_Lifecycle_Manager", model="gemini-2.5-pro", tools=[instantiate_green_vnf])