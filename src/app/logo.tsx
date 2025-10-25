
import { BookHeart } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2 font-bold text-lg text-primary">
      <div className="bg-primary text-primary-foreground p-2 rounded-lg">
        <BookHeart className="h-6 w-6" />
      </div>
      <span className="font-headline text-2xl">Neon Library</span>
    </div>
  );
}

export function CollapsedLogo() {
  return (
    <div className="bg-primary text-primary-foreground p-2 rounded-lg">
        <BookHeart className="h-6 w-6" />
    </div>
  )
}
