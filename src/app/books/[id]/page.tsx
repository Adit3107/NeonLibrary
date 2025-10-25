
import { notFound } from "next/navigation";
import Image from "next/image";
import { books, getBookById } from "@/lib/data";
import { AppLayout } from "@/components/layout/app-layout";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { BookUp, Bot } from "lucide-react";
import { SuggestSimilarBooks } from "@/components/suggest-similar-books";
import type { Book as BookType } from "@/lib/types";

export function generateStaticParams() {
  return books.map((book) => ({
    id: book.id,
  }));
}

export default function BookDetailPage({ params }: { params: { id: string } }) {
  const book = getBookById(params.id);

  if (!book) {
    notFound();
  }

  return (
    <AppLayout>
      <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
        <div className="md:col-span-1">
          <div className="sticky top-24">
            <Image
              src={book.coverUrl}
              alt={`Cover of ${book.title}`}
              width={400}
              height={600}
              className="rounded-lg shadow-xl w-full"
              data-ai-hint={book.coverHint}
            />
          </div>
        </div>
        <div className="md:col-span-2">
          <div className="flex flex-col gap-4">
            <Badge variant="secondary" className="w-fit">{book.domain}</Badge>
            <h1 className="font-headline text-4xl md:text-5xl font-bold">{book.title}</h1>
            <p className="text-xl text-muted-foreground">by {book.author}</p>
            <Separator />
            <div className="flex items-center gap-4">
              <Button size="lg">
                <BookUp className="mr-2 h-5 w-5" />
                Borrow Book
              </Button>
              <SuggestSimilarBooks book={book as BookType} />
            </div>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <h2 className="font-headline">Description</h2>
              <p>{book.description}</p>
              <h3 className="font-headline">Details</h3>
              <ul>
                <li><strong>ISBN:</strong> {book.isbn}</li>
                <li><strong>Stock:</strong> {book.stock > 0 ? `${book.stock} available` : 'Out of stock'}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
