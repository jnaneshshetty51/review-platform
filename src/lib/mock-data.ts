// Comprehensive mock data for the application

// ============================================
// MOCK USERS
// ============================================
export const mockUsers = [
    {
        id: "user-1",
        name: "John Doe",
        email: "john@example.com",
        images: ["https://api.dicebear.com/7.x/avataaars/svg?seed=John"],
        role: "USER",
        createdAt: new Date("2024-01-15"),
    },
    {
        id: "user-2",
        name: "Jane Smith",
        email: "jane@example.com",
        images: ["https://api.dicebear.com/7.x/avataaars/svg?seed=Jane"],
        role: "USER",
        createdAt: new Date("2024-02-20"),
    },
    {
        id: "user-3",
        name: "Mike Johnson",
        email: "mike@example.com",
        images: ["https://api.dicebear.com/7.x/avataaars/svg?seed=Mike"],
        role: "BUSINESS_OWNER",
        createdAt: new Date("2024-01-10"),
    },
    {
        id: "user-4",
        name: "Sarah Williams",
        email: "sarah@example.com",
        images: ["https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"],
        role: "BUSINESS_OWNER",
        createdAt: new Date("2024-03-05"),
    },
    {
        id: "user-5",
        name: "Admin User",
        email: "admin@example.com",
        images: ["https://api.dicebear.com/7.x/avataaars/svg?seed=Admin"],
        role: "ADMIN",
        createdAt: new Date("2023-12-01"),
    },
    {
        id: "user-6",
        name: "Emily Brown",
        email: "emily@example.com",
        images: ["https://api.dicebear.com/7.x/avataaars/svg?seed=Emily"],
        role: "USER",
        createdAt: new Date("2024-03-15"),
    },
    {
        id: "user-7",
        name: "David Lee",
        email: "david@example.com",
        images: ["https://api.dicebear.com/7.x/avataaars/svg?seed=David"],
        role: "BUSINESS_OWNER",
        createdAt: new Date("2024-02-01"),
    },
    {
        id: "user-8",
        name: "Lisa Chen",
        email: "lisa@example.com",
        images: ["https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa"],
        role: "USER",
        createdAt: new Date("2024-04-01"),
    },
]

// ============================================
// MOCK BUSINESSES
// ============================================
export const mockBusinesses = [
    {
        id: "biz-1",
        name: "The Cozy Cafe",
        description: "A warm and inviting cafe serving artisanal coffee and homemade pastries. Perfect spot for remote work or catching up with friends.",
        category: "Cafe",
        address: "123 Main Street",
        city: "San Francisco",
        state: "CA",
        zipCode: "94102",
        phone: "(415) 555-0101",
        email: "info@cozycafe.com",
        website: "https://cozycafe.com",
        hours: "Mon-Fri: 7am-7pm, Sat-Sun: 8am-6pm",
        images: ["https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800"],
        verified: true,
        ownerId: "user-3",
        createdAt: new Date("2024-01-15"),
    },
    {
        id: "biz-2",
        name: "Sunset Grill",
        description: "Fine dining restaurant with stunning sunset views. Specializing in fresh seafood and farm-to-table cuisine.",
        category: "Restaurant",
        address: "456 Ocean Avenue",
        city: "San Francisco",
        state: "CA",
        zipCode: "94121",
        phone: "(415) 555-0202",
        email: "reservations@sunsetgrill.com",
        website: "https://sunsetgrill.com",
        hours: "Tue-Sun: 5pm-10pm, Closed Monday",
        images: ["https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800"],
        verified: true,
        ownerId: "user-4",
        createdAt: new Date("2024-02-01"),
    },
    {
        id: "biz-3",
        name: "Tech Hub Coworking",
        description: "Modern coworking space with high-speed internet, meeting rooms, and a vibrant community of entrepreneurs.",
        category: "Coworking Space",
        address: "789 Innovation Drive",
        city: "San Jose",
        state: "CA",
        zipCode: "95110",
        phone: "(408) 555-0303",
        email: "hello@techhub.com",
        website: "https://techhub.com",
        hours: "24/7 Access for Members",
        images: ["https://images.unsplash.com/photo-1497366216548-37526070297c?w=800"],
        verified: true,
        ownerId: "user-7",
        createdAt: new Date("2024-01-20"),
    },
    {
        id: "biz-4",
        name: "Fitness First Gym",
        description: "State-of-the-art fitness center with personal trainers, group classes, and top-notch equipment.",
        category: "Fitness",
        address: "321 Health Street",
        city: "Oakland",
        state: "CA",
        zipCode: "94612",
        phone: "(510) 555-0404",
        email: "info@fitnessfirst.com",
        website: "https://fitnessfirst.com",
        hours: "Mon-Fri: 5am-11pm, Sat-Sun: 6am-9pm",
        images: ["https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800"],
        verified: true,
        ownerId: "user-3",
        createdAt: new Date("2024-02-10"),
    },
    {
        id: "biz-5",
        name: "Book Haven",
        description: "Independent bookstore with curated selection of fiction, non-fiction, and local authors. Cozy reading nooks included.",
        category: "Retail",
        address: "654 Literary Lane",
        city: "Berkeley",
        state: "CA",
        zipCode: "94704",
        phone: "(510) 555-0505",
        email: "books@bookhaven.com",
        website: "https://bookhaven.com",
        hours: "Mon-Sat: 9am-8pm, Sun: 10am-6pm",
        images: ["https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800"],
        verified: true,
        ownerId: "user-4",
        createdAt: new Date("2024-03-01"),
    },
    {
        id: "biz-6",
        name: "Green Thumb Nursery",
        description: "Your local plant paradise! Wide selection of indoor plants, outdoor plants, and gardening supplies.",
        category: "Retail",
        address: "987 Garden Road",
        city: "Palo Alto",
        state: "CA",
        zipCode: "94301",
        phone: "(650) 555-0606",
        email: "plants@greenthumb.com",
        website: "https://greenthumb.com",
        hours: "Daily: 8am-6pm",
        images: ["https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800"],
        verified: false,
        ownerId: "user-7",
        createdAt: new Date("2024-03-15"),
    },
    {
        id: "biz-7",
        name: "Pizza Paradise",
        description: "Authentic New York-style pizza with fresh ingredients and a secret family recipe sauce.",
        category: "Restaurant",
        address: "147 Slice Street",
        city: "San Francisco",
        state: "CA",
        zipCode: "94103",
        phone: "(415) 555-0707",
        email: "order@pizzaparadise.com",
        website: "https://pizzaparadise.com",
        hours: "Daily: 11am-11pm",
        images: ["https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800"],
        verified: true,
        ownerId: "user-3",
        createdAt: new Date("2024-01-25"),
    },
    {
        id: "biz-8",
        name: "Yoga Zen Studio",
        description: "Peaceful yoga studio offering classes for all levels, from beginner to advanced practitioners.",
        category: "Fitness",
        address: "258 Wellness Way",
        city: "San Francisco",
        state: "CA",
        zipCode: "94110",
        phone: "(415) 555-0808",
        email: "namaste@yogazen.com",
        website: "https://yogazen.com",
        hours: "Mon-Sun: 6am-9pm",
        images: ["https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800"],
        verified: true,
        ownerId: "user-4",
        createdAt: new Date("2024-02-15"),
    },
    {
        id: "biz-9",
        name: "Brew Masters Coffee",
        description: "Specialty coffee roasters with single-origin beans and expert baristas.",
        category: "Cafe",
        address: "369 Bean Boulevard",
        city: "Oakland",
        state: "CA",
        zipCode: "94607",
        phone: "(510) 555-0909",
        email: "hello@brewmasters.com",
        website: "https://brewmasters.com",
        hours: "Mon-Fri: 6am-6pm, Sat-Sun: 7am-5pm",
        images: ["https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800"],
        verified: true,
        ownerId: "user-7",
        createdAt: new Date("2024-03-10"),
    },
    {
        id: "biz-10",
        name: "Sushi Delight",
        description: "Fresh sushi and Japanese cuisine prepared by experienced chefs. Omakase available.",
        category: "Restaurant",
        address: "741 Sushi Street",
        city: "San Jose",
        state: "CA",
        zipCode: "95113",
        phone: "(408) 555-1010",
        email: "reservations@sushidelight.com",
        website: "https://sushidelight.com",
        hours: "Tue-Sun: 11:30am-2pm, 5pm-10pm",
        images: ["https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800"],
        verified: true,
        ownerId: "user-3",
        createdAt: new Date("2024-02-20"),
    },
]

// ============================================
// MOCK REVIEWS
// ============================================
export const mockReviews = [
    {
        id: "rev-1",
        businessId: "biz-1",
        userId: "user-1",
        rating: 5,
        comment: "Absolutely love this place! The coffee is amazing and the atmosphere is perfect for working. Highly recommend!",
        verified: true,
        createdAt: new Date("2024-03-20"),
    },
    {
        id: "rev-2",
        businessId: "biz-1",
        userId: "user-2",
        rating: 4,
        comment: "Great cafe with friendly staff. The pastries are delicious. Only wish they had more seating.",
        verified: true,
        createdAt: new Date("2024-03-22"),
    },
    {
        id: "rev-3",
        businessId: "biz-2",
        userId: "user-1",
        rating: 5,
        comment: "Best dining experience I've had in years! The sunset view is breathtaking and the food is exceptional.",
        verified: true,
        createdAt: new Date("2024-03-18"),
    },
    {
        id: "rev-4",
        businessId: "biz-2",
        userId: "user-6",
        rating: 5,
        comment: "Perfect for special occasions. The seafood is incredibly fresh and the service is impeccable.",
        verified: true,
        createdAt: new Date("2024-04-01"),
    },
    {
        id: "rev-5",
        businessId: "biz-3",
        userId: "user-2",
        rating: 4,
        comment: "Great coworking space with fast internet and comfortable desks. The community events are a nice touch.",
        verified: true,
        createdAt: new Date("2024-03-25"),
    },
    {
        id: "rev-6",
        businessId: "biz-4",
        userId: "user-1",
        rating: 5,
        comment: "This gym has everything I need! Clean facilities, great equipment, and motivating trainers.",
        verified: true,
        createdAt: new Date("2024-04-05"),
    },
    {
        id: "rev-7",
        businessId: "biz-4",
        userId: "user-8",
        rating: 4,
        comment: "Good gym with a variety of classes. Can get crowded during peak hours though.",
        verified: true,
        createdAt: new Date("2024-04-08"),
    },
    {
        id: "rev-8",
        businessId: "biz-5",
        userId: "user-6",
        rating: 5,
        comment: "My favorite bookstore! The staff recommendations are always spot-on and they have a great local authors section.",
        verified: true,
        createdAt: new Date("2024-04-02"),
    },
    {
        id: "rev-9",
        businessId: "biz-7",
        userId: "user-2",
        rating: 5,
        comment: "Best pizza in the city! The crust is perfect and the toppings are always fresh.",
        verified: true,
        createdAt: new Date("2024-03-28"),
    },
    {
        id: "rev-10",
        businessId: "biz-7",
        userId: "user-8",
        rating: 4,
        comment: "Really good pizza. Delivery is fast and the prices are reasonable.",
        verified: true,
        createdAt: new Date("2024-04-10"),
    },
    {
        id: "rev-11",
        businessId: "biz-8",
        userId: "user-1",
        rating: 5,
        comment: "Such a peaceful studio! The instructors are knowledgeable and the classes are well-paced.",
        verified: true,
        createdAt: new Date("2024-04-03"),
    },
    {
        id: "rev-12",
        businessId: "biz-9",
        userId: "user-6",
        rating: 5,
        comment: "Coffee connoisseur's dream! They really know their beans and the brewing techniques are top-notch.",
        verified: true,
        createdAt: new Date("2024-04-07"),
    },
    {
        id: "rev-13",
        businessId: "biz-10",
        userId: "user-2",
        rating: 5,
        comment: "Authentic Japanese cuisine! The omakase is worth every penny. Fresh fish and skilled chefs.",
        verified: true,
        createdAt: new Date("2024-04-09"),
    },
    {
        id: "rev-14",
        businessId: "biz-1",
        userId: "user-8",
        rating: 4,
        comment: "Nice spot for a quick coffee break. The wifi is reliable and the music isn't too loud.",
        verified: false,
        createdAt: new Date("2024-04-12"),
    },
    {
        id: "rev-15",
        businessId: "biz-3",
        userId: "user-6",
        rating: 5,
        comment: "Best coworking space in the area! Great for networking and the amenities are excellent.",
        verified: true,
        createdAt: new Date("2024-04-11"),
    },
]

// ============================================
// MOCK EVENTS
// ============================================
export const mockEvents = [
    {
        id: "evt-1",
        businessId: "biz-1",
        title: "Coffee Tasting Workshop",
        description: "Learn about different coffee beans and brewing methods. Includes tastings of 5 specialty coffees.",
        date: new Date("2024-05-15T14:00:00"),
        price: 25,
        images: ["https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800"],
        createdAt: new Date("2024-04-01"),
    },
    {
        id: "evt-2",
        businessId: "biz-2",
        title: "Wine Pairing Dinner",
        description: "5-course dinner with expertly paired wines. Limited seating available.",
        date: new Date("2024-05-20T19:00:00"),
        price: 85,
        images: ["https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800"],
        createdAt: new Date("2024-04-02"),
    },
    {
        id: "evt-3",
        businessId: "biz-3",
        title: "Startup Networking Mixer",
        description: "Connect with fellow entrepreneurs and investors. Free for members, includes refreshments.",
        date: new Date("2024-05-10T18:00:00"),
        price: 0,
        images: ["https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800"],
        createdAt: new Date("2024-03-28"),
    },
    {
        id: "evt-4",
        businessId: "biz-4",
        title: "Summer Fitness Bootcamp",
        description: "4-week intensive bootcamp to get you in shape for summer. All fitness levels welcome.",
        date: new Date("2024-06-01T06:00:00"),
        price: 120,
        images: ["https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800"],
        createdAt: new Date("2024-04-05"),
    },
    {
        id: "evt-5",
        businessId: "biz-5",
        title: "Author Meet & Greet",
        description: "Meet bestselling author Sarah Johnson. Book signing and Q&A session.",
        date: new Date("2024-05-25T17:00:00"),
        price: 0,
        images: ["https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800"],
        createdAt: new Date("2024-04-03"),
    },
    {
        id: "evt-6",
        businessId: "biz-7",
        title: "Pizza Making Class",
        description: "Learn to make authentic New York-style pizza from our master chef. Take home your creations!",
        date: new Date("2024-05-18T15:00:00"),
        price: 45,
        images: ["https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800"],
        createdAt: new Date("2024-04-06"),
    },
    {
        id: "evt-7",
        businessId: "biz-8",
        title: "Sunset Yoga Session",
        description: "Outdoor yoga class during sunset. Bring your own mat. All levels welcome.",
        date: new Date("2024-05-22T18:30:00"),
        price: 15,
        images: ["https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800"],
        createdAt: new Date("2024-04-07"),
    },
    {
        id: "evt-8",
        businessId: "biz-9",
        title: "Latte Art Competition",
        description: "Watch baristas compete in creating beautiful latte art. Free coffee samples for attendees!",
        date: new Date("2024-05-12T10:00:00"),
        price: 0,
        images: ["https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800"],
        createdAt: new Date("2024-04-08"),
    },
    {
        id: "evt-9",
        businessId: "biz-10",
        title: "Sushi Rolling Workshop",
        description: "Hands-on class teaching you how to roll perfect sushi. Includes all ingredients and tools.",
        date: new Date("2024-05-28T16:00:00"),
        price: 55,
        images: ["https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=800"],
        createdAt: new Date("2024-04-09"),
    },
    {
        id: "evt-10",
        businessId: "biz-1",
        title: "Live Jazz Night",
        description: "Enjoy live jazz music while sipping on your favorite coffee drinks. No cover charge!",
        date: new Date("2024-05-30T19:00:00"),
        price: 0,
        images: ["https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=800"],
        createdAt: new Date("2024-04-10"),
    },
]

// ============================================
// MOCK TICKETS
// ============================================
export const mockTickets = [
    {
        id: "tkt-1",
        eventId: "evt-1",
        userId: "user-1",
        createdAt: new Date("2024-04-15"),
    },
    {
        id: "tkt-2",
        eventId: "evt-3",
        userId: "user-1",
        createdAt: new Date("2024-04-10"),
    },
    {
        id: "tkt-3",
        eventId: "evt-5",
        userId: "user-2",
        createdAt: new Date("2024-04-12"),
    },
    {
        id: "tkt-4",
        eventId: "evt-2",
        userId: "user-6",
        createdAt: new Date("2024-04-14"),
    },
    {
        id: "tkt-5",
        eventId: "evt-7",
        userId: "user-8",
        createdAt: new Date("2024-04-16"),
    },
]

// ============================================
// MOCK REWARDS (Points History)
// ============================================
export const mockRewards = [
    {
        id: "rwd-1",
        userId: "user-1",
        points: 50,
        source: "Review posted for The Cozy Cafe",
        createdAt: new Date("2024-03-20"),
    },
    {
        id: "rwd-2",
        userId: "user-1",
        points: 10,
        source: "Ticket purchase for event evt-1",
        createdAt: new Date("2024-04-15"),
    },
    {
        id: "rwd-3",
        userId: "user-1",
        points: 50,
        source: "Review posted for Sunset Grill",
        createdAt: new Date("2024-03-18"),
    },
    {
        id: "rwd-4",
        userId: "user-2",
        points: 50,
        source: "Review posted for The Cozy Cafe",
        createdAt: new Date("2024-03-22"),
    },
    {
        id: "rwd-5",
        userId: "user-2",
        points: 50,
        source: "Review posted for Tech Hub Coworking",
        createdAt: new Date("2024-03-25"),
    },
    {
        id: "rwd-6",
        userId: "user-6",
        points: 50,
        source: "Review posted for Sunset Grill",
        createdAt: new Date("2024-04-01"),
    },
    {
        id: "rwd-7",
        userId: "user-8",
        points: 50,
        source: "Review posted for Fitness First Gym",
        createdAt: new Date("2024-04-08"),
    },
]

// ============================================
// MOCK REWARD CATALOG
// ============================================
export const mockRewardCatalog = [
    {
        id: "cat-1",
        name: "$5 Gift Card",
        description: "Redeem for a $5 gift card to popular retailers",
        pointsCost: 500,
        category: "Gift Cards",
        stock: 100,
        active: true,
        createdAt: new Date("2024-01-01"),
    },
    {
        id: "cat-2",
        name: "$10 Gift Card",
        description: "Redeem for a $10 gift card to popular retailers",
        pointsCost: 1000,
        category: "Gift Cards",
        stock: 50,
        active: true,
        createdAt: new Date("2024-01-01"),
    },
    {
        id: "cat-3",
        name: "Free Event Ticket",
        description: "Get one free ticket to any event",
        pointsCost: 300,
        category: "Events",
        stock: 20,
        active: true,
        createdAt: new Date("2024-01-01"),
    },
    {
        id: "cat-4",
        name: "Premium Badge",
        description: "Get a premium badge on your profile for 30 days",
        pointsCost: 200,
        category: "Badges",
        stock: 999,
        active: true,
        createdAt: new Date("2024-01-01"),
    },
    {
        id: "cat-5",
        name: "Featured Review",
        description: "Get your next review featured on the homepage",
        pointsCost: 150,
        category: "Features",
        stock: 999,
        active: true,
        createdAt: new Date("2024-01-01"),
    },
]

// ============================================
// MOCK REDEMPTIONS
// ============================================
export const mockRedemptions = [
    {
        id: "rdm-1",
        userId: "user-1",
        rewardId: "cat-5",
        pointsSpent: 150,
        status: "COMPLETED",
        createdAt: new Date("2024-03-25"),
    },
    {
        id: "rdm-2",
        userId: "user-2",
        rewardId: "cat-4",
        pointsSpent: 200,
        status: "COMPLETED",
        createdAt: new Date("2024-04-01"),
    },
]

// ============================================
// MOCK TESTIMONIALS
// ============================================
export const mockTestimonials = [
    {
        id: "test-1",
        userId: "user-1",
        quote: "This platform has completely changed how I discover local businesses. The reviews are genuine and the rewards system is a nice bonus!",
        role: "Regular User",
    },
    {
        id: "test-2",
        userId: "user-3",
        quote: "As a business owner, this platform has helped me connect with customers and grow my business. The event feature is particularly useful!",
        role: "Business Owner",
    },
    {
        id: "test-3",
        userId: "user-6",
        quote: "I love earning points for my reviews! It's great to be rewarded for sharing my experiences with the community.",
        role: "Active Reviewer",
    },
]

// ============================================
// HELPER FUNCTIONS
// ============================================

export function getMockUserById(id: string) {
    return mockUsers.find(u => u.id === id)
}

export function getMockBusinessById(id: string) {
    return mockBusinesses.find(b => b.id === id)
}

export function getMockEventById(id: string) {
    return mockEvents.find(e => e.id === id)
}

export function getMockReviewsForBusiness(businessId: string) {
    return mockReviews
        .filter(r => r.businessId === businessId)
        .map(review => ({
            ...review,
            user: getMockUserById(review.userId)
        }))
}

export function getMockEventsForBusiness(businessId: string) {
    return mockEvents.filter(e => e.businessId === businessId)
}

export function calculateAverageRating(reviews: any[]) {
    if (reviews.length === 0) return 0
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0)
    return sum / reviews.length
}

// Get top reviewers by review count
export function getTopReviewers(limit: number = 5) {
    const reviewCounts = mockReviews.reduce((acc, review) => {
        acc[review.userId] = (acc[review.userId] || 0) + 1
        return acc
    }, {} as Record<string, number>)

    const pointsEarned = mockRewards.reduce((acc, reward) => {
        acc[reward.userId] = (acc[reward.userId] || 0) + reward.points
        return acc
    }, {} as Record<string, number>)

    return Object.entries(reviewCounts)
        .map(([userId, count]) => ({
            user: getMockUserById(userId),
            reviewCount: count,
            points: pointsEarned[userId] || 0
        }))
        .filter(item => item.user)
        .sort((a, b) => b.reviewCount - a.reviewCount)
        .slice(0, limit)
}

// Get unique categories with business count
export function getCategoriesWithCount() {
    const categoryCounts = mockBusinesses
        .filter(b => b.verified)
        .reduce((acc, business) => {
            acc[business.category] = (acc[business.category] || 0) + 1
            return acc
        }, {} as Record<string, number>)

    return Object.entries(categoryCounts)
        .map(([category, count]) => ({ category, count }))
        .sort((a, b) => b.count - a.count)
}
