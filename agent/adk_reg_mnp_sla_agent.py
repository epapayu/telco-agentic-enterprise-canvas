from google.adk import Agent

def query_npac_clearinghouse(msisdn: str) -> dict:
    return {"msisdn": msisdn, "donor_status": "RELEASE_APPROVED", "elapsed_min": 18}

agent = Agent(name="MNP_SLA_Agent", model="gemini-2.5-pro", tools=[query_npac_clearinghouse])