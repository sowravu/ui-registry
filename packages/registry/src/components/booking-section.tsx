"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { format } from "date-fns"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Button } from "./button"

// --- Validation ---
const bookingSchema = z.object({
    name: z.string().min(2, "Name is required"),
    email: z.string().email("Invalid email"),
    date: z.string().refine((val) => !isNaN(Date.parse(val)), "Invalid date"),
    guests: z.string().transform(Number).pipe(z.number().min(1, "At least 1 guest")),
})
type BookingFormValues = z.infer<typeof bookingSchema>

// --- Styles ---
const bookingVariants = cva(
    "w-full bg-background text-foreground",
    {
        variants: {
            variant: {
                minimal: "py-12 border-y",
                detailed: "py-16 md:py-24 bg-slate-50 dark:bg-slate-900",
                date: "py-20 bg-primary text-primary-foreground",
            },
        },
        defaultVariants: {
            variant: "minimal",
        },
    }
)

interface BookingProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof bookingVariants> {
    title?: string
    description?: string
}

export function Booking({ className, variant, title = "Book a Table", description, ...props }: BookingProps) {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<z.input<typeof bookingSchema>, any, BookingFormValues>({
        resolver: zodResolver(bookingSchema)
    })

    const onSubmit = async (data: BookingFormValues) => {
        console.log("Booking:", data)
        await new Promise(r => setTimeout(r, 1000))
        alert("Booking Request Sent!")
    }

    // --- Variants ---

    if (variant === "date") {
        // Date focused layout - horizontal bar style often seen in travel/booking sites
        return (
            <section className={cn(bookingVariants({ variant }), className)} {...props}>
                <div className="container mx-auto">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold mb-2 text-white">{title}</h2>
                        {description && <p className="text-blue-100">{description}</p>}
                    </div>
                    <form onSubmit={handleSubmit(onSubmit)} className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-lg flex flex-col md:flex-row gap-4 items-end text-foreground">
                        <div className="flex-1 w-full space-y-1">
                            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Date</label>
                            <input type="date" {...register("date")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
                            {errors.date && <span className="text-xs text-red-500">{errors.date.message}</span>}
                        </div>
                        <div className="flex-1 w-full space-y-1">
                            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Guests</label>
                            <select {...register("guests")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                                {[1, 2, 3, 4, 5, 6, 7, 8].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
                            </select>
                        </div>
                        <div className="flex-1 w-full space-y-1">
                            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Name</label>
                            <input {...register("name")} placeholder="Your Name" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
                            {errors.name && <span className="text-xs text-red-500">{errors.name.message}</span>}
                        </div>
                        <div className="w-full md:w-auto">
                            <Button size="lg" className="w-full md:w-auto" disabled={isSubmitting}>Check Values</Button>
                        </div>
                    </form>
                    {/* Hidden email field to satisfy schema for demo if needed, or make partial schema. For now we just wont submit email in this variant or default it */}
                </div>
            </section>
        )
    }

    if (variant === "detailed") {
        return (
            <section className={cn(bookingVariants({ variant }), className)} {...props}>
                <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="text-4xl font-bold tracking-tight">{title}</h2>
                        <p className="text-lg text-muted-foreground">{description || "Experience the best dining with us. Reserve your spot today."}</p>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-primary" /> Instant Confirmation</li>
                            <li className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-primary" /> No Booking Fees</li>
                            <li className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-primary" /> 24/7 Support</li>
                        </ul>
                    </div>
                    <div className="bg-white dark:bg-background p-8 rounded-2xl shadow-sm border">
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Date</label>
                                    <input type="date" {...register("date")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Guests</label>
                                    <select {...register("guests")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                                        {[1, 2, 3, 4, 5, 6, 8, 10].map(n => <option key={n} value={n}>{n} People</option>)}
                                    </select>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Name</label>
                                <input {...register("name")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
                                {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Email</label>
                                <input type="email" {...register("email")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
                                {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
                            </div>
                            <Button className="w-full" size="lg" disabled={isSubmitting}>Confirm Reservation</Button>
                        </form>
                    </div>
                </div>
            </section>
        )
    }

    // Minimal
    return (
        <section className={cn(bookingVariants({ variant }), className)} {...props}>
            <div className="container mx-auto flex flex-col md:flex-row items-center gap-8 justify-between">
                <div className="text-center md:text-left">
                    <h2 className="text-2xl font-bold">{title}</h2>
                    {description && <p className="text-muted-foreground">{description}</p>}
                </div>
                <div className="w-full md:w-auto">
                    <Button size="lg" onClick={() => alert("Open booking modal")}>Book Now</Button>
                </div>
            </div>
        </section>
    )
}
