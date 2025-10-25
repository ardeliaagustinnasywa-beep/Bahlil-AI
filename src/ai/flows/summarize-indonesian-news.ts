'use server';

/**
 * @fileOverview Summarizes the latest Indonesian news related to a user query.
 *
 * - summarizeIndonesianNews - A function that summarizes Indonesian news based on a query.
 * - SummarizeIndonesianNewsInput - The input type for the summarizeIndonesianNews function.
 * - SummarizeIndonesianNewsOutput - The return type for the summarizeIndonesianNews function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeIndonesianNewsInputSchema = z.object({
  query: z.string().describe('The query to search Indonesian news for.'),
});
export type SummarizeIndonesianNewsInput = z.infer<typeof SummarizeIndonesianNewsInputSchema>;

const SummarizeIndonesianNewsOutputSchema = z.object({
  summary: z.string().describe('A summary of the latest Indonesian news related to the query.'),
});
export type SummarizeIndonesianNewsOutput = z.infer<typeof SummarizeIndonesianNewsOutputSchema>;

const getIndonesianNews = ai.defineTool({
  name: 'getIndonesianNews',
  description: 'Retrieves the latest Indonesian news related to a specific query.',
  inputSchema: z.object({
    query: z.string().describe('The query to search Indonesian news for.'),
  }),
  outputSchema: z.string(),
  async fn(input) {
    // Placeholder implementation for fetching Indonesian news.
    // In a real application, this would integrate with a news API or web scraping service.
    // Ensure that the response is a string.
    return `Simulated Indonesian news: Latest news about ${input.query} in Indonesia.`;
  },
});

const summarizeIndonesianNewsPrompt = ai.definePrompt({
  name: 'summarizeIndonesianNewsPrompt',
  input: {schema: SummarizeIndonesianNewsInputSchema},
  output: {schema: SummarizeIndonesianNewsOutputSchema},
  tools: [getIndonesianNews],
  prompt: `You are an AI assistant specializing in Indonesian news.
  Your task is to provide a summary of the latest Indonesian news related to the user's query using the available tool.

  User Query: {{{query}}}

  Use the getIndonesianNews tool to retrieve the latest news and then provide a concise summary.
  Ensure the summary is relevant to Indonesia.
  `, // Make sure to add new line character at the end
});

const summarizeIndonesianNewsFlow = ai.defineFlow(
  {
    name: 'summarizeIndonesianNewsFlow',
    inputSchema: SummarizeIndonesianNewsInputSchema,
    outputSchema: SummarizeIndonesianNewsOutputSchema,
  },
  async input => {
    const {output} = await summarizeIndonesianNewsPrompt(input);
    return output!;
  }
);

export async function summarizeIndonesianNews(input: SummarizeIndonesianNewsInput): Promise<SummarizeIndonesianNewsOutput> {
  return summarizeIndonesianNewsFlow(input);
}
