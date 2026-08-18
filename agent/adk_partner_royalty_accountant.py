from google.adk import Agent

def calculate_publisher_royalties(publisher: str, plays: int) -> dict:
    return {"publisher": publisher, "plays": plays, "royalty_usd": 180000.0, "status": "CALCULATED"}

agent = Agent(name="Royalty_Accountant", model="gemini-2.5-pro", tools=[calculate_publisher_royalties])