"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  useGetTestDb,
  useCheckTable,
  useCheckTables,
  useGetTestTable,
  useAddTestTableRow,
  useEditTestTableRow,
  useDeleteTestTableRow,
  type TestTableRow,
} from "@/app/api/test-db/hooks";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ThemeToggle } from "@/components/theme";
import { Loader2, Plus, Pencil, Trash2, Database, CheckCircle2, XCircle } from "lucide-react";
import { utcToLocalTime } from "@/lib/utils";

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
});

type FormValues = z.infer<typeof formSchema>;

export default function TestTableFormPage() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingRow, setEditingRow] = useState<TestTableRow | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [rowToDelete, setRowToDelete] = useState<TestTableRow | null>(null);
  const [testDbData, setTestDbData] = useState<any>(null);
  const [checkTableData, setCheckTableData] = useState<any>(null);
  const [checkTablesData, setCheckTablesData] = useState<any>(null);

  const { data: testTableData, isLoading: isLoadingTable } = useGetTestTable();
  const { refetch: refetchTestDb, isFetching: isFetchingTestDb } = useGetTestDb();
  const { refetch: refetchCheckTable, isFetching: isFetchingCheckTable } = useCheckTable();
  const { refetch: refetchCheckTables, isFetching: isFetchingCheckTables } = useCheckTables();

  const addMutation = useAddTestTableRow();
  const editMutation = useEditTestTableRow();
  const deleteMutation = useDeleteTestTableRow();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
    },
  });

  const handleOpenAddDialog = () => {
    form.reset({ name: "" });
    setEditingRow(null);
    setIsAddDialogOpen(true);
  };

  const handleOpenEditDialog = (row: TestTableRow) => {
    form.reset({ name: row.name });
    setEditingRow(row);
    setIsAddDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsAddDialogOpen(false);
    setEditingRow(null);
    form.reset();
  };

  const onSubmit = async (values: FormValues) => {
    try {
      if (editingRow) {
        await editMutation.mutateAsync({
          id: editingRow.id,
          name: values.name,
        });
      } else {
        await addMutation.mutateAsync({ name: values.name });
      }
      handleCloseDialog();
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const handleDeleteClick = (row: TestTableRow) => {
    setRowToDelete(row);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (rowToDelete) {
      try {
        await deleteMutation.mutateAsync({ id: rowToDelete.id });
        setIsDeleteDialogOpen(false);
        setRowToDelete(null);
      } catch (error) {
        console.error("Error deleting row:", error);
      }
    }
  };

  const handleTestDbClick = async () => {
    const result = await refetchTestDb();
    if (result.data) {
      setTestDbData(result.data);
    }
  };

  const handleCheckTableClick = async () => {
    const result = await refetchCheckTable();
    if (result.data) {
      setCheckTableData(result.data);
    }
  };

  const handleCheckTablesClick = async () => {
    const result = await refetchCheckTables();
    if (result.data) {
      setCheckTablesData(result.data);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">Test Table Form</h1>
            <p className="text-muted-foreground">
              Manage test table data with CRUD operations
            </p>
          </div>
          <ThemeToggle />
        </div>

        {/* Action Buttons Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Test DB Connection
              </CardTitle>
              <CardDescription>Check database connection</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button
                onClick={handleTestDbClick}
                disabled={isFetchingTestDb}
                className="w-full"
              >
                {isFetchingTestDb ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Loading...
                  </>
                ) : (
                  "Test Connection"
                )}
              </Button>
              {testDbData && (
                <Alert variant={testDbData.success ? "default" : "destructive"}>
                  <AlertTitle>
                    {testDbData.success ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <XCircle className="h-4 w-4" />
                    )}
                  </AlertTitle>
                  <AlertDescription>
                    {testDbData.message || testDbData.error}
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Check Table
              </CardTitle>
              <CardDescription>Check if test_table exists</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button
                onClick={handleCheckTableClick}
                disabled={isFetchingCheckTable}
                className="w-full"
              >
                {isFetchingCheckTable ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Loading...
                  </>
                ) : (
                  "Check Table"
                )}
              </Button>
              {checkTableData && (
                <Alert variant={checkTableData.success ? "default" : "destructive"}>
                  <AlertTitle>
                    {checkTableData.exists ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <XCircle className="h-4 w-4" />
                    )}
                  </AlertTitle>
                  <AlertDescription>
                    {checkTableData.message}
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Check Tables
              </CardTitle>
              <CardDescription>List all tables in database</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button
                onClick={handleCheckTablesClick}
                disabled={isFetchingCheckTables}
                className="w-full"
              >
                {isFetchingCheckTables ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Loading...
                  </>
                ) : (
                  "Check Tables"
                )}
              </Button>
              {checkTablesData && (
                <Alert variant={checkTablesData.success ? "default" : "destructive"}>
                  <AlertTitle>
                    {checkTablesData.success ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <XCircle className="h-4 w-4" />
                    )}
                  </AlertTitle>
                  <AlertDescription>
                    {checkTablesData.success && checkTablesData.tables ? (
                      <div>
                        <p className="font-medium mb-2">Tables:</p>
                        <ul className="list-disc list-inside space-y-1">
                          {checkTablesData.tables.map((table: string) => (
                            <li key={table}>{table}</li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      checkTablesData.message || checkTablesData.error
                    )}
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Main Table Section */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Test Table Data</CardTitle>
                <CardDescription>
                  View and manage rows in the test_table
                </CardDescription>
              </div>
              <Button onClick={handleOpenAddDialog}>
                <Plus className="h-4 w-4 mr-2" />
                Add Row
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {isLoadingTable ? (
              <div className="flex justify-center items-center py-8">
                <Loader2 className="h-6 w-6 animate-spin" />
              </div>
            ) : testTableData?.success && testTableData.data ? (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Created At</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {testTableData.data.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                          No rows found. Add your first row!
                        </TableCell>
                      </TableRow>
                    ) : (
                      testTableData.data.map((row) => (
                        <TableRow key={row.id}>
                          <TableCell className="font-medium">{row.id}</TableCell>
                          <TableCell>{row.name}</TableCell>
                          <TableCell>
                            {utcToLocalTime(row.created_at)}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleOpenEditDialog(row)}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => handleDeleteClick(row)}
                                disabled={deleteMutation.isPending}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                  {testTableData?.error || "Failed to load table data"}
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Add/Edit Dialog */}
        <Dialog open={isAddDialogOpen} onOpenChange={handleCloseDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingRow ? "Edit Row" : "Add New Row"}
              </DialogTitle>
              <DialogDescription>
                {editingRow
                  ? "Update the row information below."
                  : "Enter the information for the new row."}
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter name" {...field} />
                      </FormControl>
                      <FormDescription>
                        Enter a name for this row
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <DialogFooter>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCloseDialog}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={
                      addMutation.isPending || editMutation.isPending
                    }
                  >
                    {(addMutation.isPending || editMutation.isPending) && (
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    )}
                    {editingRow ? "Update" : "Add"}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the row
                {rowToDelete && (
                  <span className="font-medium">
                    {" "}
                    with name "{rowToDelete.name}" (ID: {rowToDelete.id})
                  </span>
                )}
                .
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setRowToDelete(null)}>
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteConfirm}
                disabled={deleteMutation.isPending}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                {deleteMutation.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Deleting...
                  </>
                ) : (
                  "Delete"
                )}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}

