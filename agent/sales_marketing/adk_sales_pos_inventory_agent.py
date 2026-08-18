from google.adk import Agent

def reserve_store_pos_item(store_id: str, sku: str) -> dict:
    return {"store": store_id, "sku": sku, "reservation_status": "RESERVED", "locker": "LOCKER-04"}

agent = Agent(name="POS_Inventory_Agent", model="gemini-2.5-pro", tools=[reserve_store_pos_item])