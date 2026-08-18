from google.adk import Agent, Tool, Runner

def run_dbt_transformations(job_id: str) -> dict:
    return {"job": job_id, "models_built": 450, "status": "DBT_SUCCESS"}

lakehouse_agent = Agent(
    name="Data_Lakehouse_Orchestrator",
    model="gemini-2.5-pro",
    instruction="Orchestrate real-time streaming data ingestion into BigQuery.",
    tools=[run_dbt_transformations]
)

runner = Runner(agent=lakehouse_agent)