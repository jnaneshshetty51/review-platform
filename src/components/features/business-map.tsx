export function BusinessMap() {
    return (
        <div className="w-full h-full min-h-[400px] bg-muted relative rounded-lg overflow-hidden border border-border">
            <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <div className="grid grid-cols-10 gap-1 w-[150%] h-[150%] rotate-12">
                    {Array.from({ length: 100 }).map((_, i) => (
                        <div key={i} className="bg-foreground/20 rounded h-12 w-full" />
                    ))}
                </div>
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="bg-background/80 backdrop-blur-sm p-4 rounded-lg border shadow-lg text-center">
                    <p className="font-semibold text-lg">Interactive Map</p>
                    <p className="text-sm text-muted-foreground">Map view integration coming soon</p>
                </div>
            </div>

            {/* Mock Pins */}
            <div className="absolute top-1/4 left-1/4 transform -translate-x-1/2 -translate-y-1/2">
                <div className="h-4 w-4 bg-primary rounded-full animate-ping absolute" />
                <div className="h-4 w-4 bg-primary rounded-full relative border-2 border-white shadow-md" />
            </div>
            <div className="absolute top-2/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="h-4 w-4 bg-secondary rounded-full relative border-2 border-white shadow-md" />
            </div>
            <div className="absolute top-1/3 left-3/4 transform -translate-x-1/2 -translate-y-1/2">
                <div className="h-4 w-4 bg-accent rounded-full relative border-2 border-white shadow-md" />
            </div>
        </div>
    )
}
