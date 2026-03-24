import { db, PromptSchema, type Prompt, type PromptType } from '../db/database';

export class DBService {
  /**
   * Retrieves all prompts and agents from the database.
   * Sorts them by creation date (newest first) by default.
   */
  static async getAllPrompts(): Promise<Prompt[]> {
    return await db.prompts.orderBy('createdAt').reverse().toArray();
  }

  /**
   * Retrieves prompts or agents by their type.
   */
  static async getPromptsByType(type: PromptType): Promise<Prompt[]> {
    return await db.prompts
      .where('type')
      .equals(type)
      .reverse()
      .sortBy('createdAt');
  }

  /**
   * Retrieves a single prompt/agent by its ID.
   */
  static async getPromptById(id: number): Promise<Prompt | undefined> {
    return await db.prompts.get(id);
  }

  /**
   * Creates a new prompt or agent configuration.
   */
  static async createPrompt(prompt: Omit<Prompt, 'id'>): Promise<number> {
    const validated = PromptSchema.parse({
      ...prompt,
      createdAt: prompt.createdAt || new Date(),
    });
    return await db.prompts.add(validated as Prompt);
  }

  /**
   * Updates an existing prompt or agent configuration.
   */
  static async updatePrompt(id: number, updates: Partial<Omit<Prompt, 'id'>>): Promise<number> {
    // For updates, we use partial validation or just check the fields being updated
    // Simple approach: validate the merged object or use .partial()
    const existing = await db.prompts.get(id);
    if (!existing) throw new Error(`Prompt with id ${id} not found`);
    
    const validated = PromptSchema.parse({
      ...existing,
      ...updates,
    });
    
    return await db.prompts.update(id, validated);
  }

  /**
   * Deletes a prompt or agent from the database.
   */
  static async deletePrompt(id: number): Promise<void> {
    await db.prompts.delete(id);
  }

  /**
   * Gets the total count of items in the database.
   */
  static async getCount(): Promise<number> {
    return await db.prompts.count();
  }

  /**
   * Gets counts partitioned by type.
   */
  static async getTypeCounts(): Promise<{ prompts: number; agents: number }> {
    const prompts = await db.prompts.where('type').equals('prompt').count();
    const agents = await db.prompts.where('type').equals('agent').count();
    return { prompts, agents };
  }
}

export default DBService;
