from google.adk import Agent

def execute_workday_hr_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Workday HR", "target_id": target_id}

agent = Agent(name="Remote_Work_Infrastructure_Stipend_Agent", model="gemini-2.5-pro", tools=[execute_workday_hr_action])