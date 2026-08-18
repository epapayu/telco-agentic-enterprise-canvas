from google.adk import Agent

def activate_slte_optical_wave(circuit_id: str) -> dict:
    return {"circuit": circuit_id, "capacity": "100G", "status": "WAVELENGTH_ACTIVE"}

agent = Agent(name="Subsea_Lease_Agent", model="gemini-2.5-pro", tools=[activate_slte_optical_wave])