from google.adk import Agent

def calculate_device_tradein_value(model: str, condition: str) -> dict:
    return {"model": model, "condition": condition, "credit_usd": 380.0, "status": "VALUED"}

agent = Agent(name="TradeIn_Evaluator", model="gemini-2.5-pro", tools=[calculate_device_tradein_value])