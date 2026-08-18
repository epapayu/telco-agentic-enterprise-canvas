from google.adk import Agent

def execute_private_5g_slice_capacity_sizing(campus_id: str, connected_devices: int, urllc_profile: bool) -> dict:
    """Sizes dedicated campus UPF MEC throughput and RAN PRB reservations for mission-critical enterprise workloads."""
    return {
        "status": "SUCCESS",
        "campus_id": campus_id,
        "connected_devices": connected_devices,
        "dedicated_prb_ratio": 0.35 if urllc_profile else 0.15,
        "guaranteed_latency_ms": 6.5 if urllc_profile else 15.0,
        "directorate": "network"
    }

agent = Agent(
    name="Enterprise_Private_5G_Capacity_Planner",
    model="gemini-2.5-pro",
    tools=[execute_private_5g_slice_capacity_sizing]
)
