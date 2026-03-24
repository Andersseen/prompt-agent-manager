import Dexie, { type Table } from 'dexie';

export type PromptType = 'prompt' | 'agent';

export interface Prompt {
  id?: number;
  title: string;
  type: PromptType;
  content: string;
  createdAt: Date;
}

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
