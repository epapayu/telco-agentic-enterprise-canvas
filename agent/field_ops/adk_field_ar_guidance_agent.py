from google.adk import Agent

def verify_cable_insertion_cv(image_stream_id: str) -> dict:
    return {"cables_correct": 8, "errors": 0, "status": "VERIFIED_SAFE_TO_POWERUP"}

agent = Agent(name="AR_Guidance_Agent", model="gemini-2.5-pro", tools=[verify_cable_insertion_cv])