"use client"

import { useState } from "react"
import { createBusiness } from "@/server/actions/business"
import { createReview } from "@/server/actions/review"
import { createEvent } from "@/server/actions/event"
import { purchaseTicket } from "@/server/actions/ticket"
import { useFormState } from "react-dom"

export default function ApiTestPage() {
    const [businessState, businessAction] = useFormState(createBusiness, null)
    const [activeTest, setActiveTest] = useState<string | null>(null)

    return (
        <div className="container mx-auto p-8 max-w-4xl">
            <h1 className="text-3xl font-bold mb-8">API Test Page</h1>

            <div className="space-y-8">
                {/* Business Creation Test */}
                <div className="border rounded-lg p-6">
                    <h2 className="text-xl font-semibold mb-4">Create Business</h2>
                    <form action={businessAction} className="space-y-4">
                        <input
                            name="name"
                            placeholder="Business Name"
                            className="w-full p-2 border rounded"
                            required
                        />
                        <textarea
                            name="description"
                            placeholder="Description (min 10 chars)"
                            className="w-full p-2 border rounded"
                            required
                        />
                        <input
                            name="category"
                            placeholder="Category"
                            className="w-full p-2 border rounded"
                            required
                        />
                        <input
                            name="address"
                            placeholder="Address"
                            className="w-full p-2 border rounded"
                            required
                        />
                        <input
                            name="city"
                            placeholder="City"
                            className="w-full p-2 border rounded"
                            required
                        />
                        <input
                            name="videoUrl"
                            placeholder="Video URL (optional)"
                            className="w-full p-2 border rounded"
                        />
                        <button
                            type="submit"
                            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                        >
                            Create Business
                        </button>
                        {businessState?.error && (
                            <p className="text-red-600">{businessState.error}</p>
                        )}
                    </form>
                </div>

                {/* Review Creation Test */}
                <div className="border rounded-lg p-6">
                    <h2 className="text-xl font-semibold mb-4">Create Review</h2>
                    <form action={(formData) => createReview("test-business-id", formData)} className="space-y-4">
                        <input
                            name="rating"
                            type="number"
                            min="1"
                            max="5"
                            placeholder="Rating (1-5)"
                            className="w-full p-2 border rounded"
                            required
                        />
                        <textarea
                            name="comment"
                            placeholder="Comment (min 5 chars)"
                            className="w-full p-2 border rounded"
                        />
                        <input
                            name="billUrl"
                            placeholder="Bill URL (optional)"
                            className="w-full p-2 border rounded"
                        />
                        <button
                            type="submit"
                            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                        >
                            Create Review
                        </button>
                    </form>
                </div>

                {/* Event Creation Test */}
                <div className="border rounded-lg p-6">
                    <h2 className="text-xl font-semibold mb-4">Create Event</h2>
                    <form action={createEvent} className="space-y-4">
                        <input
                            name="title"
                            placeholder="Event Title"
                            className="w-full p-2 border rounded"
                            required
                        />
                        <textarea
                            name="description"
                            placeholder="Description (min 10 chars)"
                            className="w-full p-2 border rounded"
                            required
                        />
                        <input
                            name="date"
                            type="datetime-local"
                            className="w-full p-2 border rounded"
                            required
                        />
                        <input
                            name="price"
                            type="number"
                            min="0"
                            step="0.01"
                            placeholder="Price"
                            className="w-full p-2 border rounded"
                            required
                        />
                        <input
                            name="businessId"
                            placeholder="Business ID"
                            className="w-full p-2 border rounded"
                            required
                        />
                        <button
                            type="submit"
                            className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
                        >
                            Create Event
                        </button>
                    </form>
                </div>

                {/* Ticket Purchase Test */}
                <div className="border rounded-lg p-6">
                    <h2 className="text-xl font-semibold mb-4">Purchase Ticket</h2>
                    <form action={(formData) => purchaseTicket("test-event-id", formData)} className="space-y-4">
                        <input
                            name="quantity"
                            type="number"
                            min="1"
                            placeholder="Quantity"
                            defaultValue="1"
                            className="w-full p-2 border rounded"
                            required
                        />
                        <button
                            type="submit"
                            className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700"
                        >
                            Purchase Ticket
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}
