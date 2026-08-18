from google.adk import Agent

def execute_cloud_it_capacity_planning(cloud_provider: str, vcpu_current: int, storage_tb: float) -> dict:
    """Evaluates multi-cloud Kubernetes node pool demands and forecasts quarterly compute expansion."""
    expansion_needed = vcpu_current > 10000 or storage_tb > 500.0
    return {
        "status": "SUCCESS",
        "cloud_provider": cloud_provider,
        "current_vcpu": vcpu_current,
        "current_storage_tb": storage_tb,
        "expansion_needed": expansion_needed,
        "recommended_node_pool_vcpus": vcpu_current + 2500 if expansion_needed else vcpu_current,
        "directorate": "cloud_it"
    }

agent = Agent(
    name="Enterprise_IT_Capacity_Planner",
    model="gemini-2.5-pro",
    tools=[execute_cloud_it_capacity_planning]
)
