import { randomUUID } from "crypto";

export interface IStorage {
  // Storage methods can be added here as needed
}

export class MemStorage implements IStorage {
  constructor() {
    // Initialize storage
  }
}

export const storage = new MemStorage();
