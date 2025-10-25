
"use client";
import React from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { Button } from "@/components/ui/button";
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
import { transactions, books, users } from "@/lib/data";
import { Calendar as CalendarIcon, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import type { DateRange } from "react-day-picker";
import { Input } from "@/components/ui/input";

export default function AdminTransactionsPage() {
    const [date, setDate] = React.useState<DateRange | undefined>();

    const getBook = (bookId: string) => books.find(b => b.id === bookId);
    const getUser = (userId: string) => users.find(u => u.id === userId);

  return (
    <AppLayout>
      <div className="flex flex-col gap-8">
        <header>
          <h1 className="font-headline text-4xl font-bold">Transaction History</h1>
          <p className="text-muted-foreground">
            Review all borrowing and returning activities in the library.
          </p>
        </header>

         <Card>
            <CardHeader>
                <CardTitle>Advanced Search</CardTitle>
                <CardDescription>Filter transactions by date range or other criteria.</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
                 <Popover>
                    <PopoverTrigger asChild>
                    <Button
                        id="date"
                        variant={"outline"}
                        className={cn(
                        "w-[300px] justify-start text-left font-normal",
                        !date && "text-muted-foreground"
                        )}
                    >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date?.from ? (
                        date.to ? (
                            <>
                            {format(date.from, "LLL dd, y")} -{" "}
                            {format(date.to, "LLL dd, y")}
                            </>
                        ) : (
                            format(date.from, "LLL dd, y")
                        )
                        ) : (
                        <span>Pick a start date</span>
                        )}
                    </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        initialFocus
                        mode="range"
                        defaultMonth={date?.from}
                        selected={date}
                        onSelect={setDate}
                        numberOfMonths={2}
                    />
                    </PopoverContent>
                </Popover>
                <Input placeholder="Domain (optional)" className="w-[200px]" />
                <Button>
                    <Filter className="mr-2 h-4 w-4" />
                    Apply Filters
                </Button>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>All Transactions</CardTitle>
                <CardDescription>A complete log of all library transactions.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Book</TableHead>
                            <TableHead>User</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Due Date</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {transactions.map((t) => {
                            const book = getBook(t.bookId);
                            const user = getUser(t.userId);
                            return (
                                <TableRow key={t.id}>
                                    <TableCell className="font-medium">{book?.title}</TableCell>
                                    <TableCell>{user?.name}</TableCell>
                                    <TableCell>
                                        <Badge variant={t.type === 'borrow' ? 'secondary' : 'default'}>{t.type}</Badge>
                                    </TableCell>
                                    <TableCell>{t.date.toLocaleDateString()}</TableCell>
                                    <TableCell>{t.dueDate ? t.dueDate.toLocaleDateString() : 'N/A'}</TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>

      </div>
    </AppLayout>
  );
}
