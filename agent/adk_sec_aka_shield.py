from google.adk import Agent

def freeze_aka_vector_gen(supi: str, duration_min: int) -> dict:
    return {"supi": supi, "freeze_duration_min": duration_min, "status": "VECTOR_GEN_FROZEN"}

agent = Agent(name="AKA_Security_Shield", model="gemini-2.5-pro", tools=[freeze_aka_vector_gen])