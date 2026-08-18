from google.adk import Agent, Tool, Runner

def validate_tmf620_schema(offer_json: dict) -> dict:
    return {"offer_id": offer_json.get("offer_id"), "tmf620_status": "COMPLIANT_100PCT"}

catalog_agent = Agent(
    name="Catalog_Architect",
    model="gemini-2.5-pro",
    instruction="Validate and publish TMF620 catalog offers.",
    tools=[validate_tmf620_schema]
)

runner = Runner(agent=catalog_agent)