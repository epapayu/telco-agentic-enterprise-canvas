from google.adk import Agent

def instruct_pcf_qos_boost(session_id: str, qci_level: int) -> dict:
    return {"session": session_id, "applied_qci": qci_level, "status": "QOS_BOOST_ACTIVE"}

agent = Agent(name="CAMARA_QoD_Agent", model="gemini-2.5-pro", tools=[instruct_pcf_qos_boost])