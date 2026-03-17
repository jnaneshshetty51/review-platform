"use client"

import { useState } from "react"
import { AuthCard } from "@/components/auth/auth-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"
import { Loader2, CheckCircle } from "lucide-react"

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("")
    const [loading, setLoading] = useState(false)
    const [submitted, setSubmitted] = useState(false)
    const { toast } = useToast()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        // Simulate API call
        setTimeout(() => {
            setSubmitted(true)
            setLoading(false)
            toast({
                title: "Success",
                description: "Password reset instructions sent to your email"
            })
        }, 1500)
    }

    if (submitted) {
        return (
            <AuthCard
                title="Check your email"
                description="We've sent password reset instructions to your email"
                footer={
                    <Link href="/auth/signin" className="text-primary hover:underline font-medium">
                        Back to sign in
                    </Link>
                }
            >
                <div className="text-center py-8">
                    <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                    <p className="text-muted-foreground">
                        If an account exists for {email}, you will receive password reset instructions shortly.
                    </p>
                    <Button asChild className="mt-6">
                        <Link href="/auth/signin">Back to Sign In</Link>
                    </Button>
                </div>
            </AuthCard>
        )
    }

    return (
        <AuthCard
            title="Forgot password?"
            description="Enter your email address and we'll send you instructions to reset your password"
            footer={
                <Link href="/auth/signin" className="text-primary hover:underline font-medium">
                    Back to sign in
                </Link>
            }
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="name@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={loading}
                    />
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Send Reset Instructions
                </Button>
            </form>
        </AuthCard>
    )
}
