"use client"

import { useState, useEffect } from "react"
import { searchBusinesses, getBusinessCategories, getBusinessCities } from "@/server/actions/business"
import { BusinessCard } from "@/components/businesses/business-card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Search, Filter, X } from "lucide-react"

type Business = {
    id: string
    name: string
    category: string
    city: string
    images: string[]
    verified: boolean
    averageRating: number
    reviewCount: number
}

export default function BusinessesPage() {
    const [businesses, setBusinesses] = useState<Business[]>([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState("")
    const [category, setCategory] = useState<string>("")
    const [city, setCity] = useState<string>("")
    const [minRating, setMinRating] = useState<number>(0)
    const [categories, setCategories] = useState<string[]>([])
    const [cities, setCities] = useState<string[]>([])
    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)

    // Load filter options
    useEffect(() => {
        const loadFilters = async () => {
            const [categoriesResult, citiesResult] = await Promise.all([
                getBusinessCategories(),
                getBusinessCities()
            ])

            if (categoriesResult.success && categoriesResult.categories) {
                setCategories(categoriesResult.categories)
            }

            if (citiesResult.success && citiesResult.cities) {
                setCities(citiesResult.cities)
            }
        }

        loadFilters()
    }, [])

    // Load businesses
    useEffect(() => {
        const loadBusinesses = async () => {
            setLoading(true)
            const result = await searchBusinesses({
                search: search || undefined,
                category: category || undefined,
                city: city || undefined,
                minRating: minRating > 0 ? minRating : undefined,
                page
            })

            if (result.success && result.businesses) {
                setBusinesses(result.businesses as Business[])
                if (result.pagination) {
                    setTotalPages(result.pagination.totalPages)
                }
            }

            setLoading(false)
        }

        loadBusinesses()
    }, [search, category, city, minRating, page])

    const clearFilters = () => {
        setSearch("")
        setCategory("")
        setCity("")
        setMinRating(0)
        setPage(1)
    }

    return (
        <div className="min-h-screen bg-muted/30">
            <div className="container mx-auto px-4 py-8">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-2">Discover Businesses</h1>
                    <p className="text-muted-foreground">Find the best verified businesses in your area</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Filters Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-card p-6 rounded-lg border sticky top-4">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="font-bold flex items-center gap-2">
                                    <Filter className="h-4 w-4" />
                                    Filters
                                </h2>
                                <Button variant="ghost" size="sm" onClick={clearFilters}>
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>

                            <div className="space-y-4">
                                {/* Search */}
                                <div className="space-y-2">
                                    <Label>Search</Label>
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            placeholder="Search businesses..."
                                            value={search}
                                            onChange={(e) => setSearch(e.target.value)}
                                            className="pl-9"
                                        />
                                    </div>
                                </div>

                                {/* Category */}
                                <div className="space-y-2">
                                    <Label>Category</Label>
                                    <Select value={category} onValueChange={setCategory}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="All categories" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="">All categories</SelectItem>
                                            {categories.map((cat) => (
                                                <SelectItem key={cat} value={cat}>
                                                    {cat}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* City */}
                                <div className="space-y-2">
                                    <Label>City</Label>
                                    <Select value={city} onValueChange={setCity}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="All cities" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="">All cities</SelectItem>
                                            {cities.map((c) => (
                                                <SelectItem key={c} value={c}>
                                                    {c}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Rating */}
                                <div className="space-y-2">
                                    <Label>Minimum Rating: {minRating.toFixed(1)}★</Label>
                                    <Slider
                                        value={[minRating]}
                                        onValueChange={(value) => setMinRating(value[0])}
                                        max={5}
                                        step={0.5}
                                        className="mt-2"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Results */}
                    <div className="lg:col-span-3">
                        {loading ? (
                            <div className="text-center py-12">
                                <p className="text-muted-foreground">Loading businesses...</p>
                            </div>
                        ) : businesses.length === 0 ? (
                            <div className="text-center py-12">
                                <p className="text-muted-foreground">No businesses found. Try adjusting your filters.</p>
                            </div>
                        ) : (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                    {businesses.map((business) => (
                                        <BusinessCard key={business.id} business={business} />
                                    ))}
                                </div>

                                {/* Pagination */}
                                {totalPages > 1 && (
                                    <div className="flex justify-center gap-2 mt-8">
                                        <Button
                                            variant="outline"
                                            onClick={() => setPage(p => Math.max(1, p - 1))}
                                            disabled={page === 1}
                                        >
                                            Previous
                                        </Button>
                                        <span className="flex items-center px-4">
                                            Page {page} of {totalPages}
                                        </span>
                                        <Button
                                            variant="outline"
                                            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                            disabled={page === totalPages}
                                        >
                                            Next
                                        </Button>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
