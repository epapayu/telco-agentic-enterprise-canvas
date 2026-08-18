from google.adk import Agent

def execute_lattice_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "Lattice", "target_id": target_id}

agent = Agent(name="360_Performance_Review_Synthesizer", model="gemini-2.5-pro", tools=[execute_lattice_action])