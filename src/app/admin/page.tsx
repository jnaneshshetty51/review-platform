import {
    Users,
    ArrowUpRight,
    CheckCircle,
    Receipt,
    AlertTriangle
} from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AdminDashboardPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
                <div className="flex items-center gap-2">
                    <Button>Download Reports</Button>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                        <div className="text-2xl font-bold">$14,293.00</div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
                        <div className="text-2xl font-bold">12</div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-xs text-muted-foreground">Businesses waiting for verification</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Bill Uploads</CardTitle>
                        <div className="text-2xl font-bold">+234</div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-xs text-muted-foreground">Needs manual verification</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Users</CardTitle>
                        <div className="text-2xl font-bold">573</div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-xs text-muted-foreground">+201 since last hour</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-8">
                            <div className="flex items-center">
                                <div className="ml-4 space-y-1">
                                    <p className="text-sm font-medium leading-none">New Business Signup</p>
                                    <p className="text-sm text-muted-foreground">
                                        The Coffee Club applied for verification.
                                    </p>
                                </div>
                                <div className="ml-auto font-medium">Just now</div>
                            </div>
                            <div className="flex items-center">
                                <div className="ml-4 space-y-1">
                                    <p className="text-sm font-medium leading-none">Bill Uploaded</p>
                                    <p className="text-sm text-muted-foreground">
                                        User #492 uploaded a receipt for $45.00
                                    </p>
                                </div>
                                <div className="ml-auto font-medium">2 mins ago</div>
                            </div>
                            <div className="flex items-center">
                                <div className="ml-4 space-y-1">
                                    <p className="text-sm font-medium leading-none">Subscription Payment</p>
                                    <p className="text-sm text-muted-foreground">
                                        Urban Eats renewed Premium Plan
                                    </p>
                                </div>
                                <div className="ml-auto font-medium text-green-600">+$29.00</div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Action Items</CardTitle>
                        <CardDescription>Tasks requiring your attention</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Link href="/admin/approvals">
                            <div className="flex items-center gap-4 rounded-md border p-4 hover:bg-muted/50 transition-colors cursor-pointer">
                                <CheckCircle className="h-8 w-8 text-orange-500" />
                                <div className="flex-1">
                                    <p className="text-sm font-medium">Verify New Businesses</p>
                                    <p className="text-xs text-muted-foreground">12 pending applications</p>
                                </div>
                                <Button size="sm" variant="outline">View</Button>
                            </div>
                        </Link>

                        <Link href="/admin/bills">
                            <div className="flex items-center gap-4 rounded-md border p-4 hover:bg-muted/50 transition-colors cursor-pointer">
                                <Receipt className="h-8 w-8 text-blue-500" />
                                <div className="flex-1">
                                    <p className="text-sm font-medium">Verify Receipts</p>
                                    <p className="text-xs text-muted-foreground">45 pending bills</p>
                                </div>
                                <Button size="sm" variant="outline">View</Button>
                            </div>
                        </Link>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
