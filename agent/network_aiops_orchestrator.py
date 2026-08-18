from google.adk import Agent, Tool, Runner

def adjust_antenna_tilt(cell_id: str, downtilt_delta: float) -> dict:
    return {"cell_id": cell_id, "new_downtilt": 4.5, "status": "TILT_SUCCESSFUL"}

def reboot_radio_unit(cell_id: str) -> dict:
    return {"cell_id": cell_id, "status": "RU_REBOOT_COMPLETE"}

net_aiops_agent = Agent(
    name="Network_AIOps_Orchestrator",
    model="gemini-2.5-pro",
    instruction="Orchestrate autonomous 5G network self-healing.",
    tools=[adjust_antenna_tilt, reboot_radio_unit]
)

runner = Runner(agent=net_aiops_agent)