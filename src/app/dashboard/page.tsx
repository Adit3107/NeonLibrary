
"use client";

import { AppLayout } from "@/components/layout/app-layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { books, transactions, users } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// Mock current user
const currentUser = users[1];

export default function DashboardPage() {
  const userTransactions = transactions.filter(t => t.userId === currentUser.id);
  const borrowedBooks = userTransactions.filter(t => t.type === 'borrow' && !userTransactions.some(r => r.type === 'return' && r.bookId === t.bookId));
  const history = userTransactions;

  const getBook = (bookId: string) => books.find(b => b.id === bookId);

  return (
    <AppLayout>
      <div className="flex flex-col gap-8">
        <header>
          <h1 className="font-headline text-4xl font-bold">My Dashboard</h1>
          <p className="text-muted-foreground">
            Manage your borrowed books and view your reading history.
          </p>
        </header>

        <Tabs defaultValue="borrowed">
          <TabsList>
            <TabsTrigger value="borrowed">Currently Borrowed</TabsTrigger>
            <TabsTrigger value="history">Borrowing History</TabsTrigger>
          </TabsList>
          
          <TabsContent value="borrowed">
            <Card>
              <CardHeader>
                <CardTitle>Borrowed Books</CardTitle>
                <CardDescription>
                  Books you currently have on loan.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Book</TableHead>
                      <TableHead>Date Borrowed</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {borrowedBooks.length > 0 ? borrowedBooks.map(t => {
                      const book = getBook(t.bookId);
                      return (
                        <TableRow key={t.id}>
                          <TableCell className="font-medium">{book?.title}</TableCell>
                          <TableCell>{t.date.toLocaleDateString()}</TableCell>
                          <TableCell>{t.dueDate?.toLocaleDateString()}</TableCell>
                          <TableCell className="text-right">
                            <Button variant="outline">Return</Button>
                          </TableCell>
                        </TableRow>
                      );
                    }) : (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center h-24">No books currently borrowed.</TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history">
            <Card>
              <CardHeader>
                <CardTitle>Borrowing History</CardTitle>
                <CardDescription>
                  A complete record of your transactions.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Book</TableHead>
                      <TableHead>Transaction Type</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {history.length > 0 ? history.map(t => {
                      const book = getBook(t.bookId);
                      return (
                        <TableRow key={t.id}>
                          <TableCell className="font-medium">{book?.title}</TableCell>
                          <TableCell>
                            <Badge variant={t.type === 'borrow' ? 'secondary' : 'default'}>{t.type}</Badge>
                          </TableCell>
                          <TableCell>{t.date.toLocaleDateString()}</TableCell>
                        </TableRow>
                      );
                    }) : (
                        <TableRow>
                            <TableCell colSpan={3} className="text-center h-24">No transaction history.</TableCell>
                        </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
