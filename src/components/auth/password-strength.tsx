"use client"

import { useState, useEffect } from "react"
import { Progress } from "@/components/ui/progress"
import { Check, X } from "lucide-react"

interface PasswordStrengthProps {
    password: string
}

export function PasswordStrength({ password }: PasswordStrengthProps) {
    const [strength, setStrength] = useState(0)
    const [checks, setChecks] = useState({
        length: false,
        uppercase: false,
        lowercase: false,
        number: false,
        special: false
    })

    useEffect(() => {
        const newChecks = {
            length: password.length >= 8,
            uppercase: /[A-Z]/.test(password),
            lowercase: /[a-z]/.test(password),
            number: /[0-9]/.test(password),
            special: /[^A-Za-z0-9]/.test(password)
        }

        setChecks(newChecks)

        const score = Object.values(newChecks).filter(Boolean).length
        setStrength((score / 5) * 100)
    }, [password])

    if (!password) return null

    const getStrengthColor = () => {
        if (strength < 40) return "bg-red-500"
        if (strength < 80) return "bg-yellow-500"
        return "bg-green-500"
    }

    const getStrengthText = () => {
        if (strength < 40) return "Weak"
        if (strength < 80) return "Medium"
        return "Strong"
    }

    return (
        <div className="space-y-2">
            <div className="flex items-center gap-2">
                <Progress value={strength} className="h-2" />
                <span className="text-xs font-medium">{getStrengthText()}</span>
            </div>
            <div className="grid grid-cols-2 gap-1 text-xs">
                <div className={`flex items-center gap-1 ${checks.length ? "text-green-600" : "text-muted-foreground"}`}>
                    {checks.length ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                    <span>8+ characters</span>
                </div>
                <div className={`flex items-center gap-1 ${checks.uppercase ? "text-green-600" : "text-muted-foreground"}`}>
                    {checks.uppercase ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                    <span>Uppercase</span>
                </div>
                <div className={`flex items-center gap-1 ${checks.lowercase ? "text-green-600" : "text-muted-foreground"}`}>
                    {checks.lowercase ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                    <span>Lowercase</span>
                </div>
                <div className={`flex items-center gap-1 ${checks.number ? "text-green-600" : "text-muted-foreground"}`}>
                    {checks.number ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                    <span>Number</span>
                </div>
            </div>
        </div>
    )
}
