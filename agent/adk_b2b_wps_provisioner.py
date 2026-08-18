from google.adk import Agent

def update_hss_arp_level(msisdn_list: list, arp_level: int) -> dict:
    return {"updated_lines": len(msisdn_list), "arp_level": arp_level, "status": "ACTIVE"}

agent = Agent(name="WPS_Provisioner", model="gemini-2.5-pro", tools=[update_hss_arp_level])