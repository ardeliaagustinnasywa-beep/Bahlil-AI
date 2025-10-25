export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export type ChatHistory = {
  role: 'user' | 'assistant';
  content: string;
}[];
