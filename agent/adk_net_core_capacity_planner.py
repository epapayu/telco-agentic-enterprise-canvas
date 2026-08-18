from google.adk import Agent

def execute_5g_core_capacity_dimensioning(amf_tps: int, upf_throughput_gbps: float, region: str) -> dict:
    """Calculates 5G SA Core control plane and user plane capacity headroom."""
    scaling_required = upf_throughput_gbps > 80.0 or amf_tps > 50000
    return {
        "status": "SUCCESS",
        "region": region,
        "amf_tps": amf_tps,
        "upf_throughput_gbps": upf_throughput_gbps,
        "scaling_required": scaling_required,
        "recommended_upf_instances": 4 if scaling_required else 2,
        "directorate": "network"
    }

agent = Agent(
    name="5G_SA_Cloud_Core_Capacity_Planner",
    model="gemini-2.5-pro",
    tools=[execute_5g_core_capacity_dimensioning]
)
