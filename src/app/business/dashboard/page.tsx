"use client"

import Link from "next/link"
import { BarChart3, Users, Star, DollarSign, Calendar, Settings, LogOut, ArrowUpRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function BusinessDashboardPage() {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Business Dashboard</h1>
                    <p className="text-muted-foreground">Manage your presence and track performance</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">View Public Profile</Button>
                    <Button>Create Event</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Views</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">12,345</div>
                        <p className="text-xs text-muted-foreground flex items-center mt-1">
                            <span className="text-green-500 flex items-center mr-1"><ArrowUpRight className="h-3 w-3" /> +12%</span> from last month
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
                        <Star className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">4.8</div>
                        <p className="text-xs text-muted-foreground flex items-center mt-1">
                            <span className="text-green-500 flex items-center mr-1"><ArrowUpRight className="h-3 w-3" /> +0.1</span> from last month
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Bookings</CardTitle>
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+573</div>
                        <p className="text-xs text-muted-foreground flex items-center mt-1">
                            <span className="text-green-500 flex items-center mr-1"><ArrowUpRight className="h-3 w-3" /> +20%</span> from last month
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">New Leads</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+128</div>
                        <p className="text-xs text-muted-foreground flex items-center mt-1">
                            <span className="text-green-500 flex items-center mr-1"><ArrowUpRight className="h-3 w-3" /> +15%</span> from last month
                        </p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <Card className="h-full">
                        <CardHeader>
                            <CardTitle>Recent Reviews</CardTitle>
                            <CardDescription>Latest feedback from your customers</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-6">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="flex gap-4 pb-4 border-b last:border-0 last:pb-0">
                                        <Avatar>
                                            <AvatarImage src={`https://i.pravatar.cc/150?u=${i}`} />
                                            <AvatarFallback>U{i}</AvatarFallback>
                                        </Avatar>
                                        <div className="space-y-1">
                                            <div className="flex justify-between w-full">
                                                <p className="font-medium text-sm">User {i}</p>
                                                <p className="text-xs text-muted-foreground">2 days ago</p>
                                            </div>
                                            <div className="flex">
                                                {Array.from({ length: 5 }).map((_, j) => (
                                                    <Star key={j} className={`h-3 w-3 ${j < (5 - i % 2) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`} />
                                                ))}
                                            </div>
                                            <p className="text-sm text-muted-foreground">
                                                Great experience! The service was excellent and the ambiance was perfect via the new colorful theme.
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
                <div>
                    <Card>
                        <CardHeader>
                            <CardTitle>Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <Link href="/business/dashboard/profile" className="w-full">
                                <Button variant="outline" className="w-full justify-start">
                                    <Settings className="mr-2 h-4 w-4" /> Edit Business Details
                                </Button>
                            </Link>
                            <Link href="/business/dashboard/events" className="w-full">
                                <Button variant="outline" className="w-full justify-start">
                                    <Calendar className="mr-2 h-4 w-4" /> Manage Events
                                </Button>
                            </Link>
                            <Link href="/business/dashboard/offers" className="w-full">
                                <Button variant="outline" className="w-full justify-start">
                                    <DollarSign className="mr-2 h-4 w-4" /> Create Offer/Reward
                                </Button>
                            </Link>
                            <Button variant="outline" className="w-full justify-start">
                                <BarChart3 className="mr-2 h-4 w-4" /> View Detailed Analytics
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
