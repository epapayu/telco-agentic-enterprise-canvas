from google.adk import Agent

def isolate_nsx_vlan(vm_id: str) -> dict:
    return {"vm_id": vm_id, "vlan_status": "QUARANTINED", "microsegmentation_rule": "DENY_ALL"}

agent = Agent(name="Ransomware_Isolator", model="gemini-2.5-pro", tools=[isolate_nsx_vlan])