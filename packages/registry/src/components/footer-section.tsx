import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
// import { Button } from "./button" // Assuming standard button or input

const footerVariants = cva(
    "bg-background border-t text-foreground",
    {
        variants: {
            variant: {
                simple: "py-6",
                columns: "py-12 md:py-16",
                newsletter: "py-12",
            },
        },
        defaultVariants: {
            variant: "simple",
        },
    }
)

interface FooterLink {
    label: string
    href: string
}

interface FooterColumn {
    title: string
    links: FooterLink[]
}

interface FooterProps extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof footerVariants> {
    brandName?: string
    copyright?: string
    links?: FooterLink[] | FooterColumn[] // Union type depends on variant usage
    socials?: React.ReactNode
}

export function Footer({ className, variant, brandName = "Brand", copyright = "© 2024. All rights reserved.", links, socials, ...props }: FooterProps) {

    if (variant === "newsletter") {
        return (
            <footer className={cn(footerVariants({ variant }), className)} {...props}>
                <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center px-4 md:px-6">
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold">Stay up to date</h3>
                        <p className="text-muted-foreground">Subscribe to our newsletter for the latest updates and exclusive offers.</p>
                    </div>
                    <div className="flex w-full max-w-sm items-center space-x-2">
                        <input type="email" placeholder="Enter your email" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" />
                        <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">
                            Subscribe
                        </button>
                    </div>
                </div>
                <div className="container mx-auto mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 px-4 md:px-6">
                    <p className="text-sm text-muted-foreground">{brandName} {copyright}</p>
                    <div className="flex gap-4">{socials}</div>
                </div>
            </footer>
        )
    }

    if (variant === "columns") {
        const columns = links as FooterColumn[];
        return (
            <footer className={cn(footerVariants({ variant }), className)} {...props}>
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                        <div className="col-span-2 md:col-span-1 space-y-4">
                            <h3 className="text-xl font-bold">{brandName}</h3>
                            <p className="text-sm text-muted-foreground">Building better experiences for the web.</p>
                        </div>
                        {columns?.map((col, idx) => (
                            <div key={idx} className="space-y-4">
                                <h4 className="text-sm font-semibold tracking-wider uppercase">{col.title}</h4>
                                <ul className="space-y-2">
                                    {col.links.map((link, lIdx) => (
                                        <li key={lIdx}>
                                            <a href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">{link.label}</a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <div className="pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-xs text-muted-foreground">{copyright}</p>
                        <div className="flex gap-4">{socials}</div>
                    </div>
                </div>
            </footer>
        )
    }

    // Simple
    const simpleLinks = links as FooterLink[];
    return (
        <footer className={cn(footerVariants({ variant }), className)} {...props}>
            <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4 px-4 md:px-6">
                <div className="flex items-center gap-2">
                    <span className="font-bold">{brandName}</span>
                    <span className="text-sm text-muted-foreground">{copyright}</span>
                </div>
                <nav className="flex gap-6">
                    {simpleLinks?.map((link, idx) => (
                        <a key={idx} href={link.href} className="text-sm font-medium hover:underline underlines-offset-4">{link.label}</a>
                    ))}
                </nav>
            </div>
        </footer>
    )
}
