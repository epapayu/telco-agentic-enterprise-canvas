from google.adk import Agent

def parse_otdr_distance_trace(otdr_file_id: str) -> dict:
    return {"cut_distance_km": 4.2, "gps": "32.7767,-96.7970", "status": "CUT_PINPOINTED"}

agent = Agent(name="Emergency_Splicer", model="gemini-2.5-pro", tools=[parse_otdr_distance_trace])