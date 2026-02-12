"use client"

import Link from "next/link"
import { LayoutDashboard, Star, CreditCard, Settings, LogOut, Bell, User } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { signOut } from "next-auth/react"

export default function DashboardPage() {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar Nav */}
                <div className="bg-card rounded-xl border shadow-sm p-4 h-fit sticky top-24">
                    <div className="flex items-center gap-3 mb-8 px-2">
                        <Avatar className="h-10 w-10">
                            <AvatarImage src="https://github.com/shadcn.png" />
                            <AvatarFallback>JD</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold">John Doe</p>
                            <p className="text-xs text-muted-foreground">Member since 2024</p>
                        </div>
                    </div>

                    <nav className="space-y-2">
                        <Button variant="ghost" className="w-full justify-start text-primary bg-primary/10 hover:bg-primary/20 hover:text-primary">
                            <LayoutDashboard className="mr-2 h-4 w-4" /> Overview
                        </Button>
                        <Button variant="ghost" className="w-full justify-start">
                            <Star className="mr-2 h-4 w-4" /> My Reviews
                        </Button>
                        <Button variant="ghost" className="w-full justify-start">
                            <CreditCard className="mr-2 h-4 w-4" /> Rewards & Points
                        </Button>
                        <Button variant="ghost" className="w-full justify-start">
                            <Bell className="mr-2 h-4 w-4" /> Notifications
                        </Button>
                        <Button variant="ghost" className="w-full justify-start">
                            <Settings className="mr-2 h-4 w-4" /> Settings
                        </Button>
                        <div className="pt-4 mt-4 border-t">
                            <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => signOut()}>
                                <LogOut className="mr-2 h-4 w-4" /> Log out
                            </Button>
                        </div>
                    </nav>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-3 space-y-8">
                    <h1 className="text-3xl font-bold">Welcome back, John!</h1>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground border-none">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium opacity-90">Total Rewards</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-4xl font-bold">1,250</div>
                                <p className="text-xs opacity-75 mt-1">pts available to redeem</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">Reviews Posted</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-4xl font-bold">24</div>
                                <p className="text-xs text-muted-foreground mt-1">+2 this week</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">Places Saved</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-4xl font-bold">12</div>
                                <p className="text-xs text-muted-foreground mt-1">View favorites</p>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold">Recent Activity</h2>
                        <Card>
                            <CardContent className="p-0">
                                <div className="divide-y">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="flex items-center p-4 hover:bg-muted/5 transition-colors">
                                            <div className="h-10 w-10 rounded-full bg-secondary/10 flex items-center justify-center mr-4 text-secondary">
                                                <Star className="h-5 w-5" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-medium">Reviewed "The Artisan Coffee House"</p>
                                                <p className="text-sm text-muted-foreground">Rated 5 stars • 2 days ago</p>
                                            </div>
                                            <div>
                                                {i === 1 && <span className="text-green-600 font-bold text-sm">+50 pts</span>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    )
}
