from google.adk import Agent

def issue_ble_smart_pass(tech_id: str, facility_id: str) -> dict:
    return {"tech": tech_id, "facility": facility_id, "pass_valid_hrs": 2, "status": "BLE_KEY_ISSUED"}

agent = Agent(name="Site_Access_Agent", model="gemini-2.5-pro", tools=[issue_ble_smart_pass])