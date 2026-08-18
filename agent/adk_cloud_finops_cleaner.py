from google.adk import Agent

def execute_gcp_asset_inventory_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "GCP Asset Inventory", "target_id": target_id}

agent = Agent(name="Cloud_Storage___VM_FinOps_Cleaner", model="gemini-2.5-pro", tools=[execute_gcp_asset_inventory_action])