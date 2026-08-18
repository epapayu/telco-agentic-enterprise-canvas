export interface SamplePayload {
  id: string;
  title: string;
  format: 'json' | 'csv';
  tmfApi?: string;
  directorateId: string;
  description: string;
  content: string;
}

export const SAMPLE_PAYLOADS: Record<string, SamplePayload> = {
  'tmf620-catalog': {
    id: 'tmf620-catalog',
    title: 'TM Forum TMF620 Product Catalog API',
    format: 'json',
    tmfApi: 'TMF620',
    directorateId: 'b2c',
    description: 'Commercial product offer spec, tariff bundlings, retention discounts, and eligibility rules.',
    content: JSON.stringify({
      id: "OFFER-5G-MAX-BOOST-9912",
      name: "5G Unlimited Premium Roaming Pass",
      description: "Hyper-personalized 5G retention bundle with unthrottled data and roaming perk.",
      lifecycleStatus: "Active",
      validFor: {
        startDateTime: "2026-07-01T00:00:00Z",
        endDateTime: "2026-12-31T23:59:59Z"
      },
      productOfferPrice: [
        {
          name: "Monthly Subscription Price",
          priceType: "recurring",
          price: {
            unit: "USD",
            value: 45.00
          },
          discount: {
            discountType: "percentage",
            amount: 20
          }
        }
      ],
      productSpecification: {
        id: "SPEC-5G-DATA-SLICE",
        name: "High Bandwidth Low Latency 5G Core Spec",
        targetSubscribers: "High-Risk Prepaid & Postpaid Churn Candidates"
      }
    }, null, 2)
  },

  'tmf622-product-order': {
    id: 'tmf622-product-order',
    title: 'TM Forum TMF622 Product Ordering API',
    format: 'json',
    tmfApi: 'TMF622',
    directorateId: 'b2b',
    description: 'Enterprise SD-WAN & 5G Private Slice commercial product order payload.',
    content: JSON.stringify({
      id: "ORD-TMF622-2026-9812",
      href: "https://bss.telco.com/tmf-api/productOrdering/v4/productOrder/ORD-TMF622-2026-9812",
      externalId: "RFP-ENT-SIEMENS-009",
      priority: "1",
      category: "B2B_ENTERPRISE_HIGH_CODE",
      orderDate: "2026-07-28T06:30:00Z",
      state: "acknowledged",
      relatedParty: [
        {
          id: "CUST-ENT-7721",
          name: "Siemens Smart Factory North America",
          role: "customer"
        }
      ],
      productOrderItem: [
        {
          id: "item-1",
          action: "add",
          quantity: 1,
          product: {
            name: "Enterprise Private 5G Core Slice (Gold SLA)",
            place: {
              role: "deliverySite",
              name: "Detroit Manufacturing Plant Facility #4"
            },
            productCharacteristic: [
              { name: "GuaranteedLatencyMs", value: "8" },
              { name: "DedicatedBandwidthGbps", value: "10" },
              { name: "EncryptionProtocol", value: "IPsec_AES_256" }
            ]
          }
        }
      ]
    }, null, 2)
  },

  'tmf639-resource-inventory': {
    id: 'tmf639-resource-inventory',
    title: 'TM Forum TMF639 Resource Inventory API',
    format: 'json',
    tmfApi: 'TMF639',
    directorateId: 'cto',
    description: '5G RAN gNodeB physical and virtual topology inventory record with operational state.',
    content: JSON.stringify({
      id: "RES-gNodeB-EAST-402",
      href: "https://oss.telco.com/tmf-api/resourceInventory/v4/resource/RES-gNodeB-EAST-402",
      name: "gNodeB Sector Alpha East Metropolitan",
      resourceRelationship: [
        {
          relationshipType: "connectedTo",
          resource: { id: "RES-OTN-FIBER-LINK-802", name: "DWDM Core Optical Ring West" }
        }
      ],
      resourceSpecification: {
        id: "SPEC-ERICSSON-AIR6449",
        name: "Massive MIMO 64T64R Antenna"
      },
      operationalState: "enable",
      usageState: "active",
      resourceCharacteristic: [
        { name: "FrequencyBand", value: "n78 (3.5GHz)" },
        { name: "CellCapacitySubscribers", value: "15000" },
        { name: "CurrentPowerOutputWatts", value: "240" },
        { name: "SLA_Compliance_Pct", value: "99.998" }
      ]
    }, null, 2)
  },

  'tmf641-service-order': {
    id: 'tmf641-service-order',
    title: 'TM Forum TMF641 Service Ordering API',
    format: 'json',
    tmfApi: 'TMF641',
    directorateId: 'cto',
    description: 'Technical service ordering payload for dynamic network slice self-healing traffic re-route.',
    content: JSON.stringify({
      id: "SO-TMF641-771299",
      href: "https://oss.telco.com/tmf-api/serviceOrdering/v4/serviceOrder/SO-TMF641-771299",
      category: "AIOPS_SELF_HEALING_REROUTE",
      priority: "CRITICAL",
      state: "inProgress",
      serviceOrderItem: [
        {
          id: "so-item-1",
          action: "modify",
          service: {
            name: "Backhaul Microwave Failover Route",
            serviceState: "activating",
            serviceCharacteristic: [
              { name: "PrimaryPathState", value: "DOWN_FIBER_CUT" },
              { name: "FailoverMicrowaveCapacityMbps", value: "4800" },
              { name: "QoS_TrafficClass", value: "VOICE_AND_CRITICAL_DATA" }
            ]
          }
        }
      ]
    }, null, 2)
  },

  'tmf678-billing-charge': {
    id: 'tmf678-billing-charge',
    title: 'TM Forum TMF678 Applied Customer Billing Charge API',
    format: 'json',
    tmfApi: 'TMF678',
    directorateId: 'finance',
    description: 'Applied customer rating charge event adjustment payload following automated revenue assurance re-rating.',
    content: JSON.stringify({
      id: "BILL-CHG-991823",
      chargeDate: "2026-07-28T06:15:00Z",
      chargeType: "usage_adjustment",
      description: "Re-rated international roaming data CDR switch correction",
      appliedTax: [
        { taxCategory: "VAT", taxAmount: { unit: "USD", value: 1.45 } }
      ],
      price: {
        unit: "USD",
        value: 14.50
      },
      billingAccount: {
        id: "ACCT-AMDOCS-882109",
        name: "Enterprise Account Corporate Mobility"
      }
    }, null, 2)
  },

  'gsma-camara-security': {
    id: 'gsma-camara-security',
    title: 'GSMA CAMARA SIM-Swap Security API',
    format: 'json',
    tmfApi: 'CAMARA Security',
    directorateId: 'security',
    description: 'Open Gateway network security API payload for verifying subscriber SIM swap status.',
    content: JSON.stringify({
      phoneNomber: "+14155552671",
      latestSimChangeDateTime: "2026-07-28T05:12:00Z",
      simSwapRiskScore: 0.96,
      riskLevel: "CRITICAL_SUSPECTED_FRAUD",
      status: "OTP_FREEZE_DISPATCHED",
      originatingLocation: {
        latitude: 37.7749,
        longitude: -122.4194,
        cellularCellId: "gNodeB_East_402"
      }
    }, null, 2)
  },

  'cdr-stream-csv': {
    id: 'cdr-stream-csv',
    title: '5G Switch Mediation CDR Usage Stream',
    format: 'csv',
    tmfApi: 'TMF635',
    directorateId: 'cdao',
    description: 'Raw high-throughput Call Detail Record (CDR) mediation sample dataset.',
    content: `cdr_id,msisdn_masked,call_type,duration_sec,data_mb,cell_id,rated_amount_usd,flag_anomaly
CDR-881920,MSK-415***2671,DATA,0,5120,gNodeB_East_402,0.00,TRUE
CDR-881921,MSK-415***8819,VOICE,142,0,gNodeB_West_109,0.35,FALSE
CDR-881922,MSK-212***9910,DATA,0,12800,gNodeB_Central_33,2.40,FALSE
CDR-881923,MSK-312***4401,SMS,0,0,gNodeB_North_88,0.05,FALSE
CDR-881924,MSK-650***1120,DATA,0,840,gNodeB_East_402,0.00,TRUE`
  }
};
