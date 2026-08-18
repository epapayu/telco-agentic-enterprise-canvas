from google.adk import Agent

def blacklist_jwt_jti(token_jti: str) -> dict:
    return {"jti": token_jti, "status": "REVOKED_GLOBALLY_IN_REDIS", "latency_ms": 42}

agent = Agent(name="Token_Quarantiner", model="gemini-2.5-pro", tools=[blacklist_jwt_jti])