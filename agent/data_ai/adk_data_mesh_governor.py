from google.adk import Agent

def apply_bq_policy_tags(dataset_id: str, columns: list) -> dict:
    return {"dataset": dataset_id, "masked_columns": columns, "status": "POLICY_TAGS_APPLIED"}

agent = Agent(name="Data_Mesh_Governor", model="gemini-2.5-pro", tools=[apply_bq_policy_tags])