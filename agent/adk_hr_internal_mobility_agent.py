from google.adk import Agent

def match_internal_employee_profiles(job_req_id: str) -> dict:
    return {"req": job_req_id, "matched_candidates": 5, "top_score_pct": 94.5, "status": "MATCHED"}

agent = Agent(name="Internal_Mobility_Agent", model="gemini-2.5-pro", tools=[match_internal_employee_profiles])