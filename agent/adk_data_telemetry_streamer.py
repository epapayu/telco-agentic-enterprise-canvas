from google.adk import Agent

def run_beam_window_aggregation(window_sec: int) -> dict:
    return {"window_sec": window_sec, "events_sec": 1042000, "status": "STREAMING_HEALTHY"}

agent = Agent(name="Telemetry_Streamer", model="gemini-2.5-pro", tools=[run_beam_window_aggregation])