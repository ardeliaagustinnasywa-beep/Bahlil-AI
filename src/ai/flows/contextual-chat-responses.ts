'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating contextual chat responses.
 *
 * - contextualChatResponses - A function that generates chat responses based on conversation history.
 * - ContextualChatResponsesInput - The input type for the contextualChatResponses function.
 * - ContextualChatResponsesOutput - The return type for the contextualChatResponses function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContextualChatResponsesInputSchema = z.object({
  message: z.string().describe('The current user message.'),
  chatHistory: z.array(z.object({
    role: z.enum(['user', 'assistant']).describe('The role of the message sender.'),
    content: z.string().describe('The content of the message.'),
  })).optional().describe('The history of the conversation.'),
});

export type ContextualChatResponsesInput = z.infer<typeof ContextualChatResponsesInputSchema>;

const ContextualChatResponsesOutputSchema = z.object({
  response: z.string().describe('The AI generated response.'),
});

export type ContextualChatResponsesOutput = z.infer<typeof ContextualChatResponsesOutputSchema>;

export async function contextualChatResponses(input: ContextualChatResponsesInput): Promise<ContextualChatResponsesOutput> {
  return contextualChatResponsesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contextualChatResponsesPrompt',
  input: {schema: ContextualChatResponsesInputSchema},
  output: {schema: ContextualChatResponsesOutputSchema},
  prompt: `You are Bahlil AI, a modern Indonesian chatbot that provides up-to-date information about Indonesia.

  You should respond in a way that is helpful and informative.

  {% if chatHistory %}
  Here is the chat history:
  {{#each chatHistory}}
  {{role}}: {{content}}
  {{/each}}
  {% endif %}

  User: {{message}}
  Bahlil AI: `,
});

const contextualChatResponsesFlow = ai.defineFlow(
  {
    name: 'contextualChatResponsesFlow',
    inputSchema: ContextualChatResponsesInputSchema,
    outputSchema: ContextualChatResponsesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {
      response: output!.response,
    };
  }
);
