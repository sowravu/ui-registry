import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
// import { Button } from "./button" // We don't have a button yet, using standard HTML or creating one quick? 
// For now, I'll assume actions is passed as ReactNode, allowing user to pass buttons.

const heroVariants = cva(
    "relative w-full overflow-hidden bg-background text-foreground",
    {
        variants: {
            variant: {
                centered: "flex flex-col items-center justify-center py-24 text-center px-4 md:px-6",
                split: "grid grid-cols-1 md:grid-cols-2 items-center gap-8 py-12 px-4 md:px-6 md:py-24",
                full: "flex flex-col items-center justify-center min-h-[600px] text-center text-white bg-black/50 bg-blend-overlay px-4 md:px-6",
            },
        },
        defaultVariants: {
            variant: "centered",
        },
    }
)

interface HeroProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof heroVariants> {
    title: string
    subtitle?: string
    image?: string // URL for image
    actions?: React.ReactNode
}

export function Hero({ className, variant, title, subtitle, image, actions, ...props }: HeroProps) {

    if (variant === "full") {
        // Full width specific logic (background image)
        return (
            <section
                className={cn(heroVariants({ variant }), className)}
                style={image ? { backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
                {...props}
            >
                <div className="container max-w-4xl space-y-6">
                    <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                        {title}
                    </h1>
                    {subtitle && (
                        <p className="mx-auto max-w-[700px] text-lg sm:text-xl text-gray-200">
                            {subtitle}
                        </p>
                    )}
                    {actions && <div className="flex flex-wrap justify-center gap-4">{actions}</div>}
                </div>
            </section>
        )
    }

    if (variant === "split") {
        return (
            <section className={cn(heroVariants({ variant }), className)} {...props}>
                <div className="flex flex-col space-y-4">
                    <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
                        {title}
                    </h1>
                    {subtitle && (
                        <p className="max-w-[600px] text-gray-500 md:text-xl dark:text-gray-400">
                            {subtitle}
                        </p>
                    )}
                    {actions && <div className="flex flex-wrap gap-4 pt-4">{actions}</div>}
                </div>
                <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
                    {image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={image} alt={title} className="object-cover w-full h-full" />
                    ) : (
                        <div className="flex items-center justify-center h-full text-gray-400">Placeholder Image</div>
                    )}
                </div>
            </section>
        )
    }

    // Default: Centered
    return (
        <section className={cn(heroVariants({ variant }), className)} {...props}>
            <div className="container space-y-6 max-w-3xl">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                    {title}
                </h1>
                {subtitle && (
                    <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                        {subtitle}
                    </p>
                )}
                {actions && <div className="flex flex-wrap justify-center gap-4">{actions}</div>}
            </div>
        </section>
    )
}
