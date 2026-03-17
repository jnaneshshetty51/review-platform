# Review Platform

A modern, full-stack Local Business Discovery and Review Platform built with Next.js 15, Prisma, and NextAuth.

## 🌟 Features

- **Business Discovery**: Browse verified local businesses across various categories (Cafes, Restaurants, Fitness, etc.).
- **Authentic Reviews**: Share experiences, provide ratings, and read authentic community feedback.
- **Reward System**: Earn points for contributing reviews and redeem them for exciting rewards.
- **Event Management**: Hosted events by businesses with integrated ticket sales.
- **Business Onboarding**: Seamless flow for business owners to list and verify their establishments.
- **Community Engagement**: Leaderboards for top reviewers and community stats.
- **Real-time Analytics**: Platform-wide stats for businesses, reviews, and events.

## 🚀 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Authentication**: [NextAuth.js](https://next-auth.js.org/)
- **Database**: [Prisma](https://www.prisma.io/) with PostgreSQL
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) & [Shadcn UI](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Storage**: [Minio](https://min.io/) for file uploads
- **Forms**: [React Hook Form](https://react-hook-form.com/) with [Zod](https://zod.dev/) validation

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Minio server (for storage)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/jnaneshshetty51/review-platform.git
   cd review-platform
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the root directory and add the following:
   ```env
   DATABASE_URL="postgresql://..."
   NEXTAUTH_SECRET="..."
   NEXTAUTH_URL="http://localhost:3000"
   MINIO_ENDPOINT="..."
   MINIO_ACCESS_KEY="..."
   MINIO_SECRET_KEY="..."
   ```

4. **Run database migrations**:
   ```bash
   npx prisma migrate dev
   ```

5. **Start the development server**:
   ```bash
   npm run dev
   ```

## 📱 Project Structure

- `src/app`: Page components and API routes (Next.js App Router).
- `src/components`: Reusable UI components.
- `src/server`: Server-side logic and Prisma queries.
- `src/lib`: Utility functions and mock data.
- `src/hooks`: Custom React hooks.
- `prisma`: Database schema and migrations.

## 📄 License

This project is licensed under the MIT License.
