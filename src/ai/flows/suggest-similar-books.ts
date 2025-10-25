'use server';

/**
 * @fileOverview An AI agent that suggests similar books based on the details and categories of a given book.
 *
 * - suggestSimilarBooks - A function that suggests similar books.
 * - SuggestSimilarBooksInput - The input type for the suggestSimilarBooks function.
 * - SuggestSimilarBooksOutput - The return type for the suggestSimilarBooks function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSimilarBooksInputSchema = z.object({
  title: z.string().describe('The title of the book.'),
  author: z.string().describe('The author of the book.'),
  domain: z.string().describe('The domain or category of the book (e.g., Science Fiction, History).'),
  description: z.string().describe('A brief summary or description of the book.'),
});
export type SuggestSimilarBooksInput = z.infer<typeof SuggestSimilarBooksInputSchema>;

const SuggestSimilarBooksOutputSchema = z.object({
  suggestions: z.array(
    z.object({
      title: z.string().describe('The title of the suggested book.'),
      author: z.string().describe('The author of the suggested book.'),
      domain: z.string().describe('The domain or category of the suggested book.'),
      reason: z.string().describe('The reason why this book is suggested.'),
    })
  ).describe('An array of similar book suggestions.'),
});
export type SuggestSimilarBooksOutput = z.infer<typeof SuggestSimilarBooksOutputSchema>;

export async function suggestSimilarBooks(input: SuggestSimilarBooksInput): Promise<SuggestSimilarBooksOutput> {
  return suggestSimilarBooksFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSimilarBooksPrompt',
  input: {schema: SuggestSimilarBooksInputSchema},
  output: {schema: SuggestSimilarBooksOutputSchema},
  prompt: `You are a book recommendation expert. Given the details of a book, you will suggest other books that the user might enjoy.

Book Title: {{{title}}}
Book Author: {{{author}}}
Book Domain: {{{domain}}}
Book Description: {{{description}}}

Suggest 3 similar books, providing the title, author, domain, and a brief reason for each suggestion.

Format your output as a JSON array of books with 'title', 'author', 'domain', and 'reason' fields.`,
});

const suggestSimilarBooksFlow = ai.defineFlow(
  {
    name: 'suggestSimilarBooksFlow',
    inputSchema: SuggestSimilarBooksInputSchema,
    outputSchema: SuggestSimilarBooksOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
