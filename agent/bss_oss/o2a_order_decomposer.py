from google.adk import Agent, Tool, Runner

def generate_tmf641_service_order(order_id: str, service_spec: str) -> dict:
    return {"service_order_id": f"SO-{order_id}", "status": "DISPATCHED_TO_OSS"}

order_agent = Agent(
    name="O2A_Order_Decomposer",
    model="gemini-2.5-pro",
    instruction="Decompose commercial orders into TMF641 service orders.",
    tools=[generate_tmf641_service_order]
)

runner = Runner(agent=order_agent)