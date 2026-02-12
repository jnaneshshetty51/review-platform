import Link from "next/link"
import Image from "next/image"
import { Calendar, MapPin, Ticket } from "lucide-react"

import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface EventCardProps {
    id: string
    title: string
    date: string
    time: string
    location: string
    image: string
    category: string
    price: string
}

export function EventCard({
    id,
    title,
    date,
    time,
    location,
    image,
    category,
    price,
}: EventCardProps) {
    return (
        <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 group border-border/50 h-full flex flex-col">
            <div className="relative aspect-video bg-muted overflow-hidden">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-background/90 text-foreground backdrop-blur-sm shadow-sm rounded-md px-2 py-1 flex flex-col items-center min-w-[50px]">
                    <span className="text-xs font-bold uppercase">{date.split(" ")[0]}</span>
                    <span className="text-lg font-bold leading-none">{date.split(" ")[1]}</span>
                </div>
                <Badge className="absolute top-3 right-3 bg-background/90 text-foreground backdrop-blur-sm hover:bg-background/100">
                    {category}
                </Badge>
            </div>

            <CardContent className="p-4 flex-grow">
                <h3 className="font-bold text-lg leading-tight mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {title}
                </h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2 text-primary" />
                        {date}, {time}
                    </div>
                    <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2 text-primary" />
                        {location}
                    </div>
                </div>
            </CardContent>

            <CardFooter className="p-4 pt-0 flex justify-between items-center border-t bg-muted/20 mt-auto">
                <div className="font-bold text-lg text-primary">
                    {price === "0" ? "Free" : `$${price}`}
                </div>
                <Button variant="outline" size="sm" className="hover:bg-primary hover:text-primary-foreground">
                    <Ticket className="h-4 w-4 mr-2" /> Get Tickets
                </Button>
            </CardFooter>
        </Card>
    )
}
