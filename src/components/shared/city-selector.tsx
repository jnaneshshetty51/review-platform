"use client"

import { useState } from "react"
import { MapPin, ChevronDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const cities = ["New York", "Los Angeles", "Chicago", "Miami", "Austin", "Seattle"]

export function CitySelector() {
    const [city, setCity] = useState("New York")

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
                    <MapPin className="h-4 w-4" />
                    <span className="hidden md:inline">{city}</span>
                    <ChevronDown className="h-4 w-4 opacity-50" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
                {cities.map((c) => (
                    <DropdownMenuItem key={c} onClick={() => setCity(c)}>
                        {c}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
