import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Gift } from "lucide-react"

interface RewardCardProps {
    reward: {
        id: string
        name: string
        description: string
        pointsCost: number
        category: string
        imageUrl: string | null
        stock: number
    }
    userBalance: number
    onRedeem: (id: string) => void
    loading?: boolean
}

export function RewardCard({ reward, userBalance, onRedeem, loading }: RewardCardProps) {
    const canAfford = userBalance >= reward.pointsCost
    const inStock = reward.stock > 0

    return (
        <Card className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-48 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                {reward.imageUrl ? (
                    <img
                        src={reward.imageUrl}
                        alt={reward.name}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <Gift className="h-16 w-16 text-primary/40" />
                )}
                <Badge className="absolute top-2 right-2" variant="secondary">
                    {reward.category}
                </Badge>
            </div>
            <CardContent className="p-4">
                <h3 className="font-bold text-lg mb-2">{reward.name}</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {reward.description}
                </p>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                        <span className="text-2xl font-bold text-primary">{reward.pointsCost}</span>
                        <span className="text-sm text-muted-foreground">points</span>
                    </div>
                    <Button
                        onClick={() => onRedeem(reward.id)}
                        disabled={!canAfford || !inStock || loading}
                        size="sm"
                    >
                        {!inStock ? "Out of Stock" : !canAfford ? "Not Enough Points" : "Redeem"}
                    </Button>
                </div>
                {reward.stock < 10 && reward.stock > 0 && (
                    <p className="text-xs text-orange-600 mt-2">Only {reward.stock} left!</p>
                )}
            </CardContent>
        </Card>
    )
}
