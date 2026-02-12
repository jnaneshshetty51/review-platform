import Link from "next/link"
import Image from "next/image"
import { MessageSquare, Heart, Share2, MoreHorizontal } from "lucide-react"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface CommunityPostProps {
    id: string
    user: {
        name: string
        avatar: string
        handle: string
    }
    content: string
    image?: string
    topic: string
    timestamp: string
    likes: number
    comments: number
}

export function CommunityPostCard({
    id,
    user,
    content,
    image,
    topic,
    timestamp,
    likes,
    comments,
}: CommunityPostProps) {
    return (
        <Card className="mb-6 hover:border-primary/50 transition-colors">
            <CardHeader className="flex flex-row items-start justify-between p-4 pb-0">
                <div className="flex items-center gap-3">
                    <Avatar>
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{user.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                        <div className="flex items-center gap-2">
                            <p className="font-semibold text-sm">{user.name}</p>
                            <span className="text-muted-foreground text-xs">@{user.handle}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{timestamp}</p>
                    </div>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
            </CardHeader>

            <CardContent className="p-4 space-y-3">
                <Badge variant="secondary" className="mb-2">{topic}</Badge>
                <p className="text-sm leading-relaxed whitespace-pre-line">{content}</p>

                {image && (
                    <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
                        <Image
                            src={image}
                            alt="Post attachment"
                            fill
                            className="object-cover"
                        />
                    </div>
                )}
            </CardContent>

            <CardFooter className="p-2 border-t flex justify-between bg-muted/10">
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-red-500 hover:bg-red-50">
                    <Heart className="h-4 w-4 mr-2" /> {likes}
                </Button>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary hover:bg-primary/10">
                    <MessageSquare className="h-4 w-4 mr-2" /> {comments}
                </Button>
                <Button variant="ghost" size="sm" className="text-muted-foreground">
                    <Share2 className="h-4 w-4" />
                </Button>
            </CardFooter>
        </Card>
    )
}
