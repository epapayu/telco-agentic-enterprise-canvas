from google.adk import Agent

def deploy_kpatch_binary(cve_id: str, node_count: int) -> dict:
    return {"cve": cve_id, "nodes_patched": node_count, "reboot_required": False, "status": "SUCCESS"}

agent = Agent(name="Patch_Automator", model="gemini-2.5-pro", tools=[deploy_kpatch_binary])