
import Image from "next/image";
import Link from "next/link";
import { AppLayout } from "@/components/layout/app-layout";
import { BookCard } from "@/components/book-card";
import { books } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function Home() {
  return (
    <AppLayout>
      <div className="flex flex-col gap-8">
        <header className="flex flex-col gap-4">
          <h1 className="font-headline text-4xl font-bold">Book Catalog</h1>
          <p className="text-muted-foreground">
            Browse our collection of books. Borrow, read, and expand your horizons.
          </p>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search by title, author, domain, or ISBN..."
              className="pl-10"
            />
          </div>
        </header>
        <main>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </main>
      </div>
    </AppLayout>
  );
}
