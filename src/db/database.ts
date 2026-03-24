import Dexie, { type Table } from 'dexie';
import { z } from 'zod';

export const PromptTypeSchema = z.enum(['prompt', 'agent']);
export type PromptType = z.infer<typeof PromptTypeSchema>;

export const PromptSchema = z.object({
  id: z.number().optional(),
  title: z.string().min(1, 'Title is required').max(100),
  type: PromptTypeSchema,
  content: z.string().min(1, 'Content is required'),
  createdAt: z.date().optional().default(() => new Date()),
});

export type Prompt = z.infer<typeof PromptSchema>;

export class PromptsDatabase extends Dexie {
  prompts!: Table<Prompt>;

  constructor() {
    super('PromptsDatabase');
    this.version(1).stores({
      prompts: '++id, title, type, createdAt',
    });
  }
}

export const db = new PromptsDatabase();
