
'use client';

import { useState } from 'react';
import { suggestSimilarBooks } from '@/ai/flows/suggest-similar-books';
import type { SuggestSimilarBooksOutput, SuggestSimilarBooksInput } from '@/ai/flows/suggest-similar-books';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Bot, Loader2, Sparkles } from 'lucide-react';
import { Book } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { useToast } from '@/hooks/use-toast';

export function SuggestSimilarBooks({ book }: { book: Book }) {
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<SuggestSimilarBooksOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleSuggest = async () => {
    setLoading(true);
    setError(null);
    setSuggestions(null);
    try {
      const input: SuggestSimilarBooksInput = {
        title: book.title,
        author: book.author,
        domain: book.domain,
        description: book.description,
      };
      const result = await suggestSimilarBooks(input);
      setSuggestions(result);
    } catch (e) {
      console.error(e);
      setError('Failed to get suggestions. Please try again later.');
      toast({
        variant: "destructive",
        title: "AI Suggestion Error",
        description: "There was a problem getting suggestions from the AI.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" onClick={handleSuggest}>
          <Bot className="mr-2 h-5 w-5" />
          Suggest Similar
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-headline text-2xl">
            <Sparkles className="h-6 w-6 text-accent" />
            Similar to {book.title}
          </DialogTitle>
          <DialogDescription>
            Here are some AI-powered suggestions you might also enjoy.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          {loading && (
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <Loader2 className="h-6 w-6 animate-spin" />
              <span>Generating suggestions...</span>
            </div>
          )}
          {error && (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {suggestions && (
            <div className="grid gap-4">
              {suggestions.suggestions.map((suggestion, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <h3 className="font-bold font-headline">{suggestion.title}</h3>
                  <p className="text-sm text-muted-foreground">{suggestion.author} - <span className='italic'>{suggestion.domain}</span></p>
                  <p className="mt-2 text-sm">{suggestion.reason}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
