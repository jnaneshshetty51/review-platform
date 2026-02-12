import { PlayCircle } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const PICKS = [
    {
        id: 1,
        influencer: "Foodie Priya",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100",
        place: "The Only Place",
        image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=400&auto=format&fit=crop",
        quote: "Best steaks in town! 🥩"
    },
    {
        id: 2,
        influencer: "Travel with Sam",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100",
        place: "Windmills Craftworks",
        image: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?q=80&w=400&auto=format&fit=crop",
        quote: "Jazz & Beer perfection 🎷🍺"
    },
    {
        id: 3,
        influencer: "Fitness Rahul",
        avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=100",
        place: "Cult.fit HSR",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=400&auto=format&fit=crop",
        quote: "Killer workout vibes 💪"
    },
    {
        id: 4,
        influencer: "Style by Ananya",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100",
        place: "Bounce Salon",
        image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=400&auto=format&fit=crop",
        quote: "Ask for mystical facial ✨"
    }
]

export default function InfluencerPicks() {
    return (
        <section className="py-20 bg-pink-50/50">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <div className="h-1 w-10 bg-pink-500 rounded-full" />
                            <span className="text-pink-500 font-bold uppercase tracking-wider text-sm">Creator's Choice</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold">Influencer Recommendation</h2>
                    </div>
                </div>

                <div className="flex overflow-x-auto pb-6 gap-6 scrollbar-hide snap-x">
                    {PICKS.map((pick) => (
                        <div key={pick.id} className="relative flex-none w-[260px] aspect-[3/4] rounded-2xl overflow-hidden group cursor-pointer snap-center shadow-lg">
                            <img src={pick.image} alt={pick.place} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                            <div className="absolute top-3 left-3 flex items-center gap-2">
                                <Avatar className="h-8 w-8 border-2 border-white">
                                    <AvatarImage src={pick.avatar} />
                                    <AvatarFallback>{pick.influencer[0]}</AvatarFallback>
                                </Avatar>
                                <span className="text-white text-xs font-bold drop-shadow-md">{pick.influencer}</span>
                            </div>

                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <PlayCircle className="h-12 w-12 text-white fill-pink-500/50" />
                            </div>

                            <div className="absolute bottom-4 left-4 right-4 text-white">
                                <p className="text-sm font-medium italic mb-2">"{pick.quote}"</p>
                                <h3 className="font-bold text-lg">{pick.place}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
