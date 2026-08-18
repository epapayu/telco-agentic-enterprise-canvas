from google.adk import Agent

def apply_spanner_mutations(mutation_batch_size: int) -> dict:
    return {"synced_rows": mutation_batch_size, "lag_ms": 14, "status": "SYNCHRONIZED"}

agent = Agent(name="DB_Replicator", model="gemini-2.5-pro", tools=[apply_spanner_mutations])