"use client"

import { UploadCloud, Video, Image as ImageIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ContentControlPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Content Control</h1>
                <p className="text-muted-foreground">Manage featured banners and educational content.</p>
            </div>

            <Tabs defaultValue="banners" className="w-full">
                <TabsList>
                    <TabsTrigger value="banners">Featured Banners</TabsTrigger>
                    <TabsTrigger value="videos">Influencer Videos</TabsTrigger>
                </TabsList>

                <TabsContent value="banners" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Homepage Banners</CardTitle>
                            <CardDescription>Upload banners for the main discovery carousel.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="border-2 border-dashed rounded-lg p-12 flex flex-col items-center justify-center text-center hover:bg-muted/50 transition-colors cursor-pointer">
                                <UploadCloud className="h-12 w-12 text-muted-foreground mb-4" />
                                <h3 className="font-semibold text-lg">Upload Promotional Banner</h3>
                                <p className="text-muted-foreground">Drag and drop or click to select (1920x600).</p>
                                <Button className="mt-4" variant="secondary">Select Image</Button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                                <div className="relative aspect-[3/1] bg-muted rounded-md overflow-hidden group">
                                    <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <Button variant="destructive" size="sm">Remove</Button>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="videos" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Featured Videos</CardTitle>
                            <CardDescription>Manage influencer walkthroughs and promotional clips.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="border-2 border-dashed rounded-lg p-12 flex flex-col items-center justify-center text-center hover:bg-muted/50 transition-colors cursor-pointer">
                                <Video className="h-12 w-12 text-muted-foreground mb-4" />
                                <h3 className="font-semibold text-lg">Upload Video Content</h3>
                                <p className="text-muted-foreground">MP4 or WebM (Max 500MB).</p>
                                <Button className="mt-4" variant="secondary">Select Video</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
