"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface Column<T> {
    header: string
    accessor: (item: T) => React.ReactNode
    className?: string
}

interface Action<T> {
    label: string
    onClick: (item: T) => void
    variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
    disabled?: (item: T) => boolean
}

interface AdminTableProps<T> {
    data: T[]
    columns: Column<T>[]
    actions?: Action<T>[]
    emptyMessage?: string
}

export function AdminTable<T extends { id: string }>({
    data,
    columns,
    actions,
    emptyMessage = "No data available"
}: AdminTableProps<T>) {
    if (data.length === 0) {
        return (
            <div className="text-center py-12 text-muted-foreground">
                {emptyMessage}
            </div>
        )
    }

    return (
        <div className="border rounded-lg">
            <Table>
                <TableHeader>
                    <TableRow>
                        {columns.map((column, index) => (
                            <TableHead key={index} className={column.className}>
                                {column.header}
                            </TableHead>
                        ))}
                        {actions && actions.length > 0 && (
                            <TableHead className="text-right">Actions</TableHead>
                        )}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((item) => (
                        <TableRow key={item.id}>
                            {columns.map((column, index) => (
                                <TableCell key={index} className={column.className}>
                                    {column.accessor(item)}
                                </TableCell>
                            ))}
                            {actions && actions.length > 0 && (
                                <TableCell className="text-right">
                                    <div className="flex gap-2 justify-end">
                                        {actions.map((action, index) => (
                                            <Button
                                                key={index}
                                                size="sm"
                                                variant={action.variant || "outline"}
                                                onClick={() => action.onClick(item)}
                                                disabled={action.disabled?.(item)}
                                            >
                                                {action.label}
                                            </Button>
                                        ))}
                                    </div>
                                </TableCell>
                            )}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}
