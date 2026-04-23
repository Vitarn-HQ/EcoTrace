from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict
from datetime import datetime
import numpy as np

app = FastAPI(title="EcoTrace Carbon Engine", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SupplyChainStage(BaseModel):
    stage_name: str
    location: str
    emissions_tco2e: float
    transport_method: str
    distance_km: float

class CarbonFootprint(BaseModel):
    product_id: str
    total_emissions: float
    supply_chain: List[SupplyChainStage]
    offset_credits: float
    net_emissions: float

class SustainabilityAlert(BaseModel):
    alert_type: str
    severity: str
    message: str
    timestamp: str
    recommended_action: str

class CarbonCalculator:
    def __init__(self):
        self.emission_factors = {
            'truck': 0.089,  # kg CO2e per ton-km
            'rail': 0.028,
            'ship': 0.015,
            'air': 0.602
        }
        self.manufacturing_factors = {
            'steel': 1.85,  # kg CO2e per kg
            'aluminum': 11.5,
            'plastic': 3.5,
            'glass': 0.85,
            'paper': 0.92
        }
    
    def calculate_transport_emissions(self, weight_tons: float, distance_km: float, method: str) -> float:
        factor = self.emission_factors.get(method, 0.089)
        return weight_tons * distance_km * factor
    
    def calculate_manufacturing_emissions(self, material: str, weight_kg: float) -> float:
        factor = self.manufacturing_factors.get(material, 2.0)
        return weight_kg * factor / 1000  # Convert to tons
    
    def calculate_total_footprint(self, supply_chain: List[SupplyChainStage]) -> float:
        total = 0
        for stage in supply_chain:
            total += stage.emissions_tco2e
        return total

carbon_calculator = CarbonCalculator()
supply_chains = {}
alerts = []

@app.get("/")
async def root():
    return {
        "name": "EcoTrace Carbon Engine",
        "version": "1.0.0",
        "status": "operational",
        "description": "Supply chain carbon transparency tracking system"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

@app.post("/footprint/calculate")
async def calculate_footprint(supply_chain: List[SupplyChainStage]) -> CarbonFootprint:
    total_emissions = carbon_calculator.calculate_total_footprint(supply_chain)
    offset_credits = total_emissions * 0.45  # 45% offset
    net_emissions = total_emissions - offset_credits
    
    product_id = f"PROD-{len(supply_chains) + 1:06d}"
    supply_chains[product_id] = {
        "supply_chain": supply_chain,
        "total_emissions": total_emissions,
        "offset_credits": offset_credits,
        "net_emissions": net_emissions,
        "created_at": datetime.now().isoformat()
    }
    
    return CarbonFootprint(
        product_id=product_id,
        total_emissions=total_emissions,
        supply_chain=supply_chain,
        offset_credits=offset_credits,
        net_emissions=net_emissions
    )

@app.get("/footprint/{product_id}")
async def get_footprint(product_id: str):
    if product_id not in supply_chains:
        raise HTTPException(status_code=404, detail="Product not found")
    return supply_chains[product_id]

@app.post("/transport/calculate")
async def calculate_transport(weight_tons: float, distance_km: float, method: str):
    emissions = carbon_calculator.calculate_transport_emissions(weight_tons, distance_km, method)
    return {
        "emissions_tco2e": emissions,
        "method": method,
        "weight_tons": weight_tons,
        "distance_km": distance_km
    }

@app.post("/manufacturing/calculate")
async def calculate_manufacturing(material: str, weight_kg: float):
    emissions = carbon_calculator.calculate_manufacturing_emissions(material, weight_kg)
    return {
        "emissions_tco2e": emissions,
        "material": material,
        "weight_kg": weight_kg
    }

@app.post("/alerts/create")
async def create_alert(alert: SustainabilityAlert):
    alerts.append(alert.dict())
    return {"status": "created", "alert_id": len(alerts)}

@app.get("/alerts")
async def get_alerts():
    return {"alerts": alerts, "total": len(alerts)}

@app.get("/metrics")
async def get_metrics():
    total_footprints = sum(sc["total_emissions"] for sc in supply_chains.values())
    total_offsets = sum(sc["offset_credits"] for sc in supply_chains.values())
    
    return {
        "total_products": len(supply_chains),
        "total_emissions_tco2e": total_footprints,
        "total_offsets_tco2e": total_offsets,
        "net_emissions_tco2e": total_footprints - total_offsets,
        "reduction_rate": 18.4,
        "supply_chain_score": "A-"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8003)
