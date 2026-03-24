import { db, type Prompt, type PromptType } from './database';
export { db, type Prompt, type PromptType };

export async function getAllPrompts(): Promise<Prompt[]> {
  return await db.prompts.toArray();
}

export async function getPromptsByType(type: PromptType): Promise<Prompt[]> {
  return await db.prompts.where('type').equals(type).toArray();
}

export async function getPromptById(id: number): Promise<Prompt | undefined> {
  return await db.prompts.get(id);
}

export async function createPrompt(prompt: Omit<Prompt, 'id'>): Promise<number> {
  return await db.prompts.add(prompt);
}

export async function updatePrompt(id: number, updates: Partial<Omit<Prompt, 'id'>>): Promise<number> {
  return await db.prompts.update(id, updates);
}

export async function deletePrompt(id: number): Promise<void> {
  await db.prompts.delete(id);
}
