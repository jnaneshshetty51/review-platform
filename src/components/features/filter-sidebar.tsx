"use client"

import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

export function FilterSidebar() {
    return (
        <div className="space-y-6">
            <div>
                <h3 className="font-semibold mb-4">Categories</h3>
                <div className="space-y-2">
                    {["Restaurants", "Cafes", "Hotels", "Shopping", "Services", "Nightlife"].map((category) => (
                        <div key={category} className="flex items-center space-x-2">
                            <Checkbox id={category} />
                            <Label htmlFor={category} className="text-sm font-normal cursor-pointer">
                                {category}
                            </Label>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="font-semibold mb-4">Price Range</h3>
                <div className="flex items-center space-x-2">
                    {["$", "$$", "$$$", "$$$$"].map((price) => (
                        <Button
                            key={price}
                            variant="outline"
                            size="sm"
                            className="px-3"
                        >
                            {price}
                        </Button>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="font-semibold mb-4">Rating</h3>
                <div className="space-y-4">
                    <Slider defaultValue={[3.5]} max={5} step={0.5} />
                    <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Any</span>
                        <span>3.5+</span>
                        <span>5.0</span>
                    </div>
                </div>
            </div>

            <div>
                <h3 className="font-semibold mb-4">Features</h3>
                <div className="space-y-2">
                    {["Has Video Review", "Verified Owner", "Online Booking", "Offers"].map((feature) => (
                        <div key={feature} className="flex items-center space-x-2">
                            <Checkbox id={feature} />
                            <Label htmlFor={feature} className="text-sm font-normal cursor-pointer">
                                {feature}
                            </Label>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
