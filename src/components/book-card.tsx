
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import type { Book } from '@/lib/types';

export function BookCard({ book }: { book: Book }) {
  return (
    <Link href={`/books/${book.id}`} className="group block">
      <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 h-full flex flex-col">
        <div className="aspect-[2/3] w-full overflow-hidden">
          <Image
            src={book.coverUrl}
            alt={`Cover of ${book.title}`}
            width={400}
            height={600}
            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={book.coverHint}
          />
        </div>
        <CardContent className="p-4 flex-grow flex flex-col justify-between">
            <div>
                <h3 className="font-headline font-semibold text-lg leading-tight truncate">{book.title}</h3>
                <p className="text-sm text-muted-foreground">{book.author}</p>
            </div>
        </CardContent>
      </Card>
    </Link>
  );
}
