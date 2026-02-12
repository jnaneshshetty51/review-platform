"use client"

import { Play } from "lucide-react"

const VIDEOS = [
    {
        id: 1,
        title: "Cafe Vibes",
        duration: "0:45",
        thumbnail: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=600&auto=format&fit=crop",
        views: "12K"
    },
    {
        id: 2,
        title: "Luxury Stay",
        duration: "1:20",
        thumbnail: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600&auto=format&fit=crop",
        views: "8.5K"
    },
    {
        id: 3,
        title: "Gym Tour",
        duration: "0:30",
        thumbnail: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop",
        views: "22K"
    },
    {
        id: 4,
        title: "Spa Day",
        duration: "1:00",
        thumbnail: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=600&auto=format&fit=crop",
        views: "5K"
    },
    {
        id: 5,
        title: "Fine Dining",
        duration: "0:55",
        thumbnail: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=600&auto=format&fit=crop",
        views: "15K"
    }
]

export default function TrendingWalkthroughs() {
    return (
        <section className="py-20 bg-muted/20 overflow-hidden">
            <div className="container mx-auto px-4 mb-10">
                <div className="flex items-center gap-2 mb-2">
                    <div className="h-1 w-10 bg-orange-500 rounded-full" />
                    <span className="text-orange-500 font-bold uppercase tracking-wider text-sm">Visual Tours</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">Trending Walkthroughs</h2>
            </div>

            {/* Horizontal Scroll Container */}
            <div className="flex gap-4 overflow-x-auto pb-8 px-4 container mx-auto snap-x snap-mandatory scrollbar-hide">
                {VIDEOS.map((video) => (
                    <div key={video.id} className="relative flex-none w-[280px] aspect-[9/16] rounded-2xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300 snap-center">
                        <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />

                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="bg-white/20 backdrop-blur-md rounded-full p-4 border border-white/50">
                                <Play className="h-6 w-6 text-white fill-white" />
                            </div>
                        </div>

                        <div className="absolute bottom-4 left-4 text-white">
                            <h3 className="font-bold text-lg mb-1">{video.title}</h3>
                            <div className="flex items-center text-xs opacity-80 gap-3">
                                <span>{video.views} Views</span>
                                <span>•</span>
                                <span>{video.duration}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
