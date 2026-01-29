"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Button } from "./button"

// --- Icons ---
// You would typically import these from lucide-react in a real app
const MailIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
)
const MapPinIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
)
const PhoneIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
)

// --- Validation ---
const contactSchema = z.object({
    name: z.string().min(2, "Name is required"),
    email: z.string().email("Invalid email address"),
    message: z.string().min(10, "Message must be at least 10 characters"),
})
type ContactFormValues = z.infer<typeof contactSchema>

// --- Styles ---
const contactVariants = cva(
    "py-16 md:py-24 px-4 md:px-6 bg-background text-foreground",
    {
        variants: {
            variant: {
                simple: "container mx-auto max-w-xl",
                info: "container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12",
                cta: "container mx-auto text-center max-w-4xl bg-primary/5 rounded-2xl p-12",
            },
        },
        defaultVariants: {
            variant: "simple",
        },
    }
)

interface ContactProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof contactVariants> {
    title?: string
    subtitle?: string
    email?: string
    phone?: string
    address?: string
}

export function Contact({ className, variant, title = "Get in touch", subtitle, email, phone, address, ...props }: ContactProps) {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ContactFormValues>({
        resolver: zodResolver(contactSchema),
    })

    const onSubmit = async (data: ContactFormValues) => {
        // Mock submission
        console.log("Form submitted:", data)
        await new Promise((resolve) => setTimeout(resolve, 1000))
        alert("Message sent! (Mock)")
    }

    const SimpleForm = () => (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-left">
            <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Name</label>
                <input
                    id="name"
                    {...register("name")}
                    className={cn("flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", errors.name && "border-red-500")}
                    placeholder="Your name"
                />
                {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
            </div>

            <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Email</label>
                <input
                    id="email"
                    type="email"
                    {...register("email")}
                    className={cn("flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", errors.email && "border-red-500")}
                    placeholder="you@example.com"
                />
                {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Message</label>
                <textarea
                    id="message"
                    {...register("message")}
                    className={cn("flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", errors.message && "border-red-500")}
                    placeholder="How can we help?"
                />
                {errors.message && <p className="text-sm text-red-500">{errors.message.message}</p>}
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? "Sending..." : "Send Message"}
            </Button>
        </form>
    )

    if (variant === "cta") {
        return (
            <section className={cn(contactVariants({ variant }), className)} {...props}>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">{title}</h2>
                {subtitle && <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">{subtitle}</p>}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Button size="lg" onClick={() => (document.getElementById('contact-dialog') as HTMLDialogElement)?.showModal()}>
                        Contact Sales
                    </Button>
                    <Button variant="outline" size="lg">
                        View Documentation
                    </Button>
                </div>
                <dialog id="contact-dialog" className="p-6 rounded-lg border shadow-lg backdrop:bg-black/50">
                    <div className="space-y-4">
                        <h3 className="text-lg font-bold">Contact Sales</h3>
                        <p>This is a mock dialog to verify the showModal functionality.</p>
                        <form method="dialog" className="flex justify-end">
                            <Button>Close</Button>
                        </form>
                    </div>
                </dialog>
            </section>
        )
    }

    if (variant === "info") {
        return (
            <section className={cn(contactVariants({ variant }), className)} {...props}>
                <div className="space-y-8">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">{title}</h2>
                        {subtitle && <p className="text-lg text-muted-foreground">{subtitle}</p>}
                    </div>

                    <div className="space-y-6 text-muted-foreground">
                        {email && (
                            <div className="flex items-center gap-3">
                                <MailIcon className="h-5 w-5" />
                                <span>{email}</span>
                            </div>
                        )}
                        {phone && (
                            <div className="flex items-center gap-3">
                                <PhoneIcon className="h-5 w-5" />
                                <span>{phone}</span>
                            </div>
                        )}
                        {address && (
                            <div className="flex items-center gap-3">
                                <MapPinIcon className="h-5 w-5" />
                                <span>{address}</span>
                            </div>
                        )}
                    </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-xl border">
                    <SimpleForm />
                </div>
            </section>
        )
    }

    // Default: Simple
    return (
        <section className={cn(contactVariants({ variant }), className)} {...props}>
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">{title}</h2>
                {subtitle && <p className="text-lg text-muted-foreground">{subtitle}</p>}
            </div>
            <SimpleForm />
        </section>
    )
}
