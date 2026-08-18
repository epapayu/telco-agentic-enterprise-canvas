from google.adk import Agent

def validate_tac_ntn_support(imei_tac: str) -> dict:
    return {"tac": imei_tac, "rel_17_ntn_supported": True, "status": "COMPATIBLE"}

agent = Agent(name="Satellite_Packager", model="gemini-2.5-pro", tools=[validate_tac_ntn_support])