from google.adk import Agent

def execute_gcp_iam_recommender_action(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "GCP IAM Recommender", "target_id": target_id}

agent = Agent(name="Cloud_IAM_Least_Privilege_Auditor", model="gemini-2.5-pro", tools=[execute_gcp_iam_recommender_action])