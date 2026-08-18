from google.adk import Agent

def sign_sip_passport_token(calling_num: str) -> dict:
    return {"number": calling_num, "attestation": "A_LEVEL", "status": "PASSPORT_SIGNED"}

agent = Agent(name="STIR_SHAKEN_Agent", model="gemini-2.5-pro", tools=[sign_sip_passport_token])