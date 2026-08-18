from google.adk import Agent

def set_binary_authorization_deny(image_digest: str) -> dict:
    return {"digest": image_digest, "policy": "DENY_DEPLOYMENT", "status": "QUARANTINED"}

agent = Agent(name="Container_Shield", model="gemini-2.5-pro", tools=[set_binary_authorization_deny])