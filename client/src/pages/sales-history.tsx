
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { ArrowLeft, Search, Calendar, DollarSign, ShoppingCart, TrendingUp, Eye, Trash2, Receipt, Users, Clock } from "lucide-react";
import { Link } from "wouter";
import { format } from "date-fns";

export default function SalesHistoryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState("today");
  const [customerFilter, setCustomerFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);
  const itemsPerPage = 10;

  const { data: transactions = [] } = useQuery({
    queryKey: ["/api/transactions"],
  });

  // Filter transactions based on search and filters
  const filteredTransactions = transactions.filter((transaction: any) => {
    const matchesSearch = transaction.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.paymentMethod.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCustomer = customerFilter === "all" || 
                           (customerFilter === "member" && transaction.memberId) ||
                           (customerFilter === "guest" && !transaction.memberId);

    // Date filtering
    const transactionDate = new Date(transaction.createdAt);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);

    let matchesDate = true;
    if (dateRange === "today") {
      matchesDate = transactionDate.toDateString() === today.toDateString();
    } else if (dateRange === "yesterday") {
      matchesDate = transactionDate.toDateString() === yesterday.toDateString();
    } else if (dateRange === "week") {
      const weekAgo = new Date(today);
      weekAgo.setDate(today.getDate() - 7);
      matchesDate = transactionDate >= weekAgo;
    }

    return matchesSearch && matchesCustomer && matchesDate;
  });

  // Calculate stats
  const now = new Date();
  const twentyFourHoursAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);

  const last24HourTransactions = transactions.filter((t: any) => 
    new Date(t.createdAt) >= twentyFourHoursAgo
  );

  const totalSales24h = last24HourTransactions.length;
  const totalItemsSold24h = last24HourTransactions.reduce((sum: number, t: any) => {
    try {
      const items = JSON.parse(t.items || '[]');
      return sum + items.reduce((itemSum: number, item: any) => itemSum + (item.quantity || 0), 0);
    } catch {
      return sum;
    }
  }, 0);

  const todayTransactions = transactions.filter((t: any) => 
    new Date(t.createdAt).toDateString() === now.toDateString()
  );
  const todayRevenue = todayTransactions.reduce((sum: number, t: any) => sum + parseFloat(t.total || 0), 0);

  // Pagination
  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTransactions = filteredTransactions.slice(startIndex, startIndex + itemsPerPage);

  const getCustomerBadge = (memberId: string | null) => {
    if (!memberId) {
      return <Badge variant="secondary" className="bg-gray-100 text-gray-700">Guest</Badge>;
    }
    return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Member</Badge>;
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const handleDeleteTransaction = async (transactionId: string) => {
    console.log("Deleting transaction:", transactionId);
  };

  const renderInvoiceDetails = (invoice: any) => {
    if (!invoice) return null;

    const items = JSON.parse(invoice.items || '[]');

    return (
      <div className="space-y-4">
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">Invoice ID:</span>
              <p className="text-gray-900 font-mono">#{invoice.id.slice(-8)}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Date & Time:</span>
              <p className="text-gray-900">{format(new Date(invoice.createdAt), 'MMM dd, yyyy - HH:mm')}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Customer:</span>
              <p className="text-gray-900">{invoice.member?.name || 'Guest Customer'}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Payment Method:</span>
              <p className="text-gray-900 capitalize">{invoice.paymentMethod}</p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-medium text-gray-900 mb-3">Order Items</h4>
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Qty</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item: any, index: number) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>{formatCurrency(item.price)}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell className="text-right">{formatCurrency(item.total)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">Subtotal:</span>
              <span className="text-gray-900">{formatCurrency(parseFloat(invoice.subtotal || '0'))}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">Tax:</span>
              <span className="text-gray-900">{formatCurrency(parseFloat(invoice.tax || '0'))}</span>
            </div>
            {parseFloat(invoice.cashbackEarned || '0') > 0 && (
              <div className="flex justify-between text-sm text-green-600">
                <span>Cashback Earned:</span>
                <span>+{formatCurrency(parseFloat(invoice.cashbackEarned))}</span>
              </div>
            )}
            <hr className="my-2" />
            <div className="flex justify-between font-bold text-lg">
              <span className="text-gray-900">Total:</span>
              <span className="text-gray-900">{formatCurrency(parseFloat(invoice.total))}</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/pos">
                <Button variant="ghost" size="icon" className="hover:bg-gray-100">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Receipt className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Sales History</h1>
                  <p className="text-sm text-gray-500">Track sales performance and transactions</p>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-blue-600">
                {format(new Date(), 'HH:mm')}
              </div>
              <div className="text-sm text-gray-500">
                {format(new Date(), 'EEE, MMM dd')}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Total Sales (24h)</p>
                  <p className="text-3xl font-bold">{totalSales24h}</p>
                  <div className="flex items-center mt-2 text-blue-100">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    <span className="text-sm">transactions</span>
                  </div>
                </div>
                <ShoppingCart className="w-8 h-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">Items Sold (24h)</p>
                  <p className="text-3xl font-bold">{totalItemsSold24h}</p>
                  <div className="flex items-center mt-2 text-green-100">
                    <Clock className="w-4 h-4 mr-1" />
                    <span className="text-sm">Last 24 hours</span>
                  </div>
                </div>
                <ShoppingCart className="w-8 h-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">Today's Revenue</p>
                  <p className="text-3xl font-bold">{formatCurrency(todayRevenue)}</p>
                  <div className="flex items-center mt-2 text-purple-100">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span className="text-sm">{todayTransactions.length} orders today</span>
                  </div>
                </div>
                <TrendingUp className="w-8 h-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    placeholder="Search by invoice ID or payment method..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-4">
                <Select value={dateRange} onValueChange={setDateRange}>
                  <SelectTrigger className="w-40">
                    <Calendar className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="yesterday">Yesterday</SelectItem>
                    <SelectItem value="week">This Week</SelectItem>
                    <SelectItem value="all">All Time</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={customerFilter} onValueChange={setCustomerFilter}>
                  <SelectTrigger className="w-40">
                    <Users className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Customers</SelectItem>
                    <SelectItem value="member">Members</SelectItem>
                    <SelectItem value="guest">Guests</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sales Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Sales History</span>
              <Badge variant="secondary">{filteredTransactions.length} transactions</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Sale ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedTransactions.map((transaction: any) => (
                    <TableRow key={transaction.id}>
                      <TableCell>
                        <span className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">
                          #{transaction.id.slice(-8)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">
                          {transaction.memberId ? 'Member Customer' : 'Guest Customer'}
                        </div>
                        {transaction.memberId && (
                          <div className="text-sm text-gray-500">
                            ID: {transaction.memberId.slice(-8)}
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        {getCustomerBadge(transaction.memberId)}
                      </TableCell>
                      <TableCell>
                        <div className="font-bold text-lg">
                          {formatCurrency(parseFloat(transaction.total))}
                        </div>
                        <div className="text-sm text-gray-500 capitalize">
                          {transaction.paymentMethod}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div className="font-medium">
                            {format(new Date(transaction.createdAt), 'MMM dd, yyyy')}
                          </div>
                          <div className="text-gray-500">
                            {format(new Date(transaction.createdAt), 'HH:mm')}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end space-x-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setSelectedInvoice(transaction)}
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                              <DialogHeader>
                                <DialogTitle>Transaction Details</DialogTitle>
                                <DialogDescription>
                                  View complete transaction details and items purchased for transaction #{transaction.id.slice(-8)}.
                                </DialogDescription>
                              </DialogHeader>
                              {renderInvoiceDetails(selectedInvoice)}
                            </DialogContent>
                          </Dialog>

                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Transaction</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to delete this transaction? This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  className="bg-red-600 hover:bg-red-700"
                                  onClick={() => handleDeleteTransaction(transaction.id)}
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {paginatedTransactions.length === 0 && (
                <div className="text-center py-12">
                  <Receipt className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No transactions found</h3>
                  <p className="text-gray-500">Try adjusting your search filters</p>
                </div>
              )}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-6">
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious 
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          if (currentPage > 1) setCurrentPage(currentPage - 1);
                        }}
                        className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                      />
                    </PaginationItem>

                    {[...Array(totalPages)].map((_, index) => {
                      const pageNumber = index + 1;
                      const isCurrentPage = pageNumber === currentPage;

                      if (
                        pageNumber === 1 ||
                        pageNumber === totalPages ||
                        (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                      ) {
                        return (
                          <PaginationItem key={pageNumber}>
                            <PaginationLink
                              href="#"
                              onClick={(e) => {
                                e.preventDefault();
                                setCurrentPage(pageNumber);
                              }}
                              isActive={isCurrentPage}
                              className="cursor-pointer"
                            >
                              {pageNumber}
                            </PaginationLink>
                          </PaginationItem>
                        );
                      } else if (
                        pageNumber === currentPage - 2 ||
                        pageNumber === currentPage + 2
                      ) {
                        return (
                          <PaginationItem key={pageNumber}>
                            <PaginationEllipsis />
                          </PaginationItem>
                        );
                      }
                      return null;
                    })}

                    <PaginationItem>
                      <PaginationNext
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          if (currentPage < totalPages) setCurrentPage(currentPage + 1);
                        }}
                        className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
