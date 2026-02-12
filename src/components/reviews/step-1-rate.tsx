"use client"

import { useState } from "react"
import { Star } from "lucide-react"
import { ReviewStepProps } from "./types"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const TAGS = [
    "Excellent Service", "Great Ambience", "Value for Money",
    "Good for Groups", "Child Friendly", "Romantic",
    "Live Music", "Tasty Food", "Clean", "Fast Service"
]

export function ReviewRateStep({ data, updateData, onNext }: ReviewStepProps) {
    const [rating, setRating] = useState(data.rating || 0)
    const [selectedTags, setSelectedTags] = useState<string[]>(data.tags || [])

    const handleRating = (value: number) => {
        setRating(value)
        updateData({ rating: value })
    }

    const toggleTag = (tag: string) => {
        const newTags = selectedTags.includes(tag)
            ? selectedTags.filter(t => t !== tag)
            : [...selectedTags, tag]

        setSelectedTags(newTags)
        updateData({ tags: newTags })
    }

    const canContinue = rating > 0 && selectedTags.length > 0

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold">How was your experience?</h2>
                <p className="text-muted-foreground">Tap the stars to rate.</p>
            </div>

            <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        type="button"
                        onClick={() => handleRating(star)}
                        className="transition-transform hover:scale-110 focus:outline-none"
                    >
                        <Star
                            className={`h-12 w-12 ${rating >= star ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"}`}
                        />
                    </button>
                ))}
            </div>

            <div className="space-y-4">
                <h3 className="text-center font-medium">What did you like?</h3>
                <div className="flex flex-wrapjustify-center gap-2">
                    {TAGS.map((tag) => (
                        <Badge
                            key={tag}
                            variant={selectedTags.includes(tag) ? "default" : "outline"}
                            className={`cursor-pointer text-sm py-1.5 px-3 hover:bg-primary/90 transition-colors
                ${selectedTags.includes(tag) ? "bg-primary text-primary-foreground" : "bg-transparent"}
              `}
                            onClick={() => toggleTag(tag)}
                        >
                            {tag}
                        </Badge>
                    ))}
                </div>
            </div>

            <div className="pt-8">
                <Button
                    onClick={onNext}
                    disabled={!canContinue}
                    className="w-full h-12 text-lg font-bold shadow-lg"
                >
                    Next: Write Review
                </Button>
            </div>
        </div>
    )
}
