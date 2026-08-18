from google.adk import Agent

def score_script_compliance(transcript: str) -> dict:
    return {"compliance_score": 95, "missing_clauses": []}

agent = Agent(name="QA_Auditor", model="gemini-2.5-pro", tools=[score_script_compliance])