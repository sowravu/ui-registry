import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
// For icons, we might render them if passed, or use Lucide in the consumer. 
// Ideally component accepts ReactNodes or a data shape.

const aboutVariants = cva(
    "py-16 md:py-24 px-4 md:px-6 bg-slate-50 dark:bg-slate-900 text-foreground", // base styles
    {
        variants: {
            variant: {
                text: "container mx-auto max-w-3xl text-center",
                image: "container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center",
                values: "container mx-auto",
            },
        },
        defaultVariants: {
            variant: "text",
        },
    }
)

interface ValueItem {
    title: string
    description: string
    icon?: React.ReactNode
}

interface AboutProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof aboutVariants> {
    title?: string // Optional for some layouts maybe?
    description?: string | React.ReactNode
    image?: string
    features?: ValueItem[] // For 'values' variant
}

export function About({ className, variant, title, description, image, features, ...props }: AboutProps) {

    if (variant === "values") {
        return (
            <section className={cn(aboutVariants({ variant }), className)} {...props}>
                <div className="text-center max-w-3xl mx-auto mb-16">
                    {title && <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">{title}</h2>}
                    {description && <p className="text-lg text-slate-600 dark:text-slate-400">{description}</p>}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features?.map((feature, index) => (
                        <div key={index} className="flex flex-col items-center text-center bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-100 dark:border-slate-700">
                            {feature.icon && <div className="mb-4 text-primary">{feature.icon}</div>}
                            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                            <p className="text-slate-600 dark:text-slate-400">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>
        )
    }

    if (variant === "image") {
        return (
            <section className={cn(aboutVariants({ variant }), className)} {...props}>
                <div className="order-2 md:order-1 relative aspect-square md:aspect-auto md:h-[500px] overflow-hidden rounded-xl">
                    {image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={image} alt={title || "About Us"} className="object-cover w-full h-full" />
                    ) : (
                        <div className="w-full h-full bg-slate-200 flex items-center justify-center">No Image</div>
                    )}
                </div>
                <div className="order-1 md:order-2 space-y-6">
                    {title && <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>}
                    <div className="text-lg text-slate-600 dark:text-slate-400 space-y-4">
                        {typeof description === 'string' ? <p>{description}</p> : description}
                    </div>
                </div>
            </section>
        )
    }

    // Default: Text
    return (
        <section className={cn(aboutVariants({ variant }), className)} {...props}>
            {title && <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">{title}</h2>}
            <div className="mx-auto prose prose-lg dark:prose-invert text-slate-600 dark:text-slate-400">
                {typeof description === 'string' ? <p>{description}</p> : description}
            </div>
        </section>
    )
}
