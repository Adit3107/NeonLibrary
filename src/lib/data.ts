
import type { Book, User, Transaction } from './types';
// This file is now primarily for type definitions and placeholder functions.
// The actual data will come from the database.

export const books: Book[] = [];
export const users: User[] = [];
export const transactions: Transaction[] = [];

export const getBookById = (id: string) => books.find(book => book.id === id);
export const getUserById = (id: string) => users.find(user => user.id === id);
