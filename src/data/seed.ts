import type { AppState, Category } from "../types";

export const CATEGORIES: Category[] = [
  { id: "technology", name: "Technology", description: "Software, hardware and digital products" },
  { id: "healthcare", name: "Healthcare", description: "Clinics, diagnostics and digital health" },
  { id: "agriculture", name: "Agriculture", description: "Farming, agri-tech and food systems" },
  { id: "education", name: "Education", description: "Edtech, skilling and institutions" },
  { id: "manufacturing", name: "Manufacturing", description: "Factories, supply chain and industrial IoT" },
  { id: "food", name: "Food & Beverage", description: "QSR, packaged foods and hospitality" },
  { id: "ecommerce", name: "E-commerce", description: "Marketplaces and D2C brands" },
  { id: "energy", name: "Renewable Energy", description: "Solar, storage and green infrastructure" },
  { id: "realestate", name: "Real Estate", description: "Housing, commercial and proptech" },
  { id: "logistics", name: "Logistics", description: "Freight, last-mile and warehousing" },
  { id: "finance", name: "Finance", description: "Fintech, credit and wealth tools" },
  { id: "ai", name: "Artificial Intelligence", description: "ML products, automation and applied AI" },
];

export function createInitialState(): AppState {
  return {
    users: [],
    ideas: [],
    requirements: [],
    matches: [],
    connections: [],
    conversations: [],
    messages: [],
    notifications: [],
    testimonials: [],
    categories: CATEGORIES,
    billing: [],
    reports: [],
    currentUserId: null,
  };
}
