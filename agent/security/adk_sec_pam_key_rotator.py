from google.adk import Agent

def run_ansible_key_push(target_nodes_count: int) -> dict:
    return {"nodes_updated": target_nodes_count, "status": "ANSIBLE_PLAYBOOK_SUCCESS"}

agent = Agent(name="PAM_Key_Rotator", model="gemini-2.5-pro", tools=[run_ansible_key_push])