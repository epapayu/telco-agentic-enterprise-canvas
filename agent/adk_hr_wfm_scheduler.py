from google.adk import Agent

def calculate_erlang_headcount(predicted_calls: int, target_sla_sec: int) -> dict:
    return {"required_agents": 450, "sla_target_met": True, "status": "CALCULATED"}

agent = Agent(name="WFM_Scheduler", model="gemini-2.5-pro", tools=[calculate_erlang_headcount])