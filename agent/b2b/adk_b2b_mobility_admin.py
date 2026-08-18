from google.adk import Agent

def execute_workday_hr_system_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Workday HR System", "target_id": target_id}

agent = Agent(name="Corporate_Mobility_Onboarding_Assistant", model="gemini-2.5-pro", tools=[execute_workday_hr_system_action])