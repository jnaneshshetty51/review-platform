"use client"

import { useState } from "react"
import { Search, PenSquare, TrendingUp, HelpCircle, MessageCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CommunityPostCard } from "@/components/shared/community-post-card"
import { Badge } from "@/components/ui/badge"

const posts = [
    {
        id: "p1",
        user: {
            name: "Alex Johnson",
            avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
            handle: "alexj"
        },
        topic: "Recommendations",
        timestamp: "2 hours ago",
        content: "Looking for the best quiet cafe to work from in the downtown area. Needs good Wi-Fi and power outlets! Any suggestions?",
        likes: 24,
        comments: 12
    },
    {
        id: "p2",
        user: {
            name: "Maria Garcia",
            avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
            handle: "mariag",
        },
        topic: "Local Gems",
        timestamp: "5 hours ago",
        content: "Just discovered this hidden garden behind the old library. Perfectly peaceful spot for a lunch break! 🌿🥪",
        image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=800&auto=format&fit=crop",
        likes: 156,
        comments: 34
    },
    {
        id: "p3",
        user: {
            name: "David Chen",
            avatar: "https://i.pravatar.cc/150?u=a04258114e29026702d",
            handle: "dchen",
        },
        topic: "Events",
        timestamp: "1 day ago",
        content: "The street food festival this weekend was amazing! Can't wait for the next one. Did anyone try the truffle fries from the blue truck? 🍟",
        likes: 89,
        comments: 21
    }
]

export default function CommunityPage() {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar */}
                <div className="lg:col-span-1 space-y-6">
                    <Button className="w-full h-12 text-lg font-bold shadow-md btn-gradient">
                        <PenSquare className="mr-2 h-4 w-4" /> New Post
                    </Button>

                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-bold uppercase text-muted-foreground">Topics</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-1">
                            <Button variant="ghost" className="w-full justify-start font-medium text-primary bg-primary/5">
                                <TrendingUp className="mr-2 h-4 w-4" /> Trending
                            </Button>
                            <Button variant="ghost" className="w-full justify-start">
                                <MessageCircle className="mr-2 h-4 w-4" /> General Chat
                            </Button>
                            <Button variant="ghost" className="w-full justify-start">
                                <Star className="mr-2 h-4 w-4" /> Recommendations
                            </Button>
                            <Button variant="ghost" className="w-full justify-start">
                                <HelpCircle className="mr-2 h-4 w-4" /> Q&A
                            </Button>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-bold uppercase text-muted-foreground">Popular Tags</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-2">
                                {["#foodie", "#nightlife", "#events", "#deals", "#photography", "#local"].map(tag => (
                                    <Badge key={tag} variant="secondary" className="cursor-pointer hover:bg-secondary/20">{tag}</Badge>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Feed */}
                <div className="lg:col-span-2">
                    <div className="mb-6 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input placeholder="Search discussions..." className="pl-10 h-10" />
                    </div>

                    <div className="space-y-0">
                        {posts.map(post => (
                            <CommunityPostCard key={post.id} {...post} />
                        ))}
                    </div>
                </div>

                {/* Right Sidebar */}
                <div className="hidden lg:block lg:col-span-1 space-y-6">
                    <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
                        <CardContent className="pt-6">
                            <h3 className="font-bold mb-2">Be an Exemplary Member</h3>
                            <p className="text-sm text-muted-foreground mb-4">
                                Earn badges and reputation points by helping others and posting quality content.
                            </p>
                            <Button variant="outline" size="sm" className="w-full">View Guidelines</Button>
                        </CardContent>
                    </Card>

                    <div className="text-xs text-muted-foreground/50 text-center">
                        <p>© 2024 Review First. All rights reserved.</p>
                        <div className="flex justify-center gap-2 mt-2">
                            <span>Privacy</span>•<span>Terms</span>•<span>Cookies</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

function Star(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
    )
}
