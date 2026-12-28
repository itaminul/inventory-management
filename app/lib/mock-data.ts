// src/lib/mock-data.ts
export const mockProducts = [
  { id: "PRD-001", name: "Thermal Barcode Printer", sku: "TBP-204", category: "Hardware", stock: 18, unit: "pcs", status: "In Stock" },
  { id: "PRD-002", name: "A4 Copy Paper (80gsm)", sku: "PAP-080", category: "Stationery", stock: 4, unit: "box", status: "Low Stock" },
  { id: "PRD-003", name: "Wireless Handheld Scanner", sku: "WHS-900", category: "Hardware", stock: 0, unit: "pcs", status: "Out of Stock" },
];

export const mockRequisitions = [
  { id: "REQ-101", department: "Warehouse A", requestedBy: "Rahim Uddin", itemsCount: 3, date: "2026-12-26", status: "Pending" },
  { id: "REQ-102", department: "IT Support", requestedBy: "Nusrat Jahan", itemsCount: 2, date: "2026-12-25", status: "Approved" },
];

export const mockReceives = [
  { id: "GRN-501", supplier: "TechSource Ltd.", poNumber: "PO-889", receivedDate: "2026-12-24", totalItems: 25 },
  { id: "GRN-502", supplier: "Dhaka Office Mart", poNumber: "PO-892", receivedDate: "2026-12-26", totalItems: 50 },
];

export const mockDistributions = [
  { id: "DST-301", reqId: "REQ-102", issuedTo: "IT Support", issuedDate: "2026-12-25", status: "Dispatched" },
];
