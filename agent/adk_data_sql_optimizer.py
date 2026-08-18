from google.adk import Agent

def execute_bigquery_information_schema_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "BigQuery INFORMATION_SCHEMA", "target_id": target_id}

agent = Agent(name="BigQuery_FinOps_SQL_Optimizer", model="gemini-2.5-pro", tools=[execute_bigquery_information_schema_action])