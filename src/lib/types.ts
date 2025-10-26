
export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  phone?: string;
  address?: string;
  role: 'ADMIN' | 'USER';
};

export type Book = {
  id: string;
  title: string;
  author: string;
  domain: string;
  isbn: string;
  pub_date: Date;
  description: string;
  quantity: number;
  coverUrl?: string;
  coverHint?: string;
};

export type Transaction = {
  id: string;
  bookId: string;
  userId: string;
  type: 'BORROW' | 'RETURN';
  date: Date;
  dueDate?: Date;
};
