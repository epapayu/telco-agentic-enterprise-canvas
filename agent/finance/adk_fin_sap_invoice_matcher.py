from google.adk import Agent

def execute_3way_sap_match(po_number: str, invoice_id: str) -> dict:
    return {"po": po_number, "invoice": invoice_id, "match_result": "100PCT_MATCH", "status": "APPROVED"}

agent = Agent(name="SAP_Invoice_Matcher", model="gemini-2.5-pro", tools=[execute_3way_sap_match])