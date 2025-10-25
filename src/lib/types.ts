
export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  phone?: string;
  address?: string;
  role: 'admin' | 'user';
};

export type Book = {
  id: string;
  title: string;
  author: string;
  domain: string;
  isbn: string;
  description: string;
  coverUrl: string;
  coverHint: string;
  stock: number;
};

export type Transaction = {
  id: string;
  bookId: string;
  userId: string;
  type: 'borrow' | 'return';
  date: Date;
  dueDate?: Date;
};
