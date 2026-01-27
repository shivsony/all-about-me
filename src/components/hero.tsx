import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Hero() {
    return (
        <section className="container mx-auto px-4 grid items-center gap-6 pb-8 pt-6 md:py-10">
            <div className="flex max-w-[980px] flex-col items-start gap-2">
                <h1 className="text-3xl font-extrabold leading-tight tracking-tighter md:text-5xl lg:text-6xl">
                    Hi, I&apos;m Shivendra Verma. <br className="hidden sm:inline" />
                    An Expert Frontend Developer.
                </h1>
                <p className="max-w-[700px] text-lg text-muted-foreground sm:text-xl">
                    With 8 years of experience building accessible, high-performance web applications.
                    Specializing in React, Next.js, and modern UI/UX.
                </p>
                <p className="text-muted-foreground">
                    From CI/CD to AWS, I have worked on a wide range of projects and technologies.
                </p>
            </div>
            <div className="flex gap-4">
                <Button asChild>
                    <Link href="#contact">Contact Me</Link>
                </Button>
                <Button variant="outline" asChild>
                    <Link href="#about">About Me</Link>
                </Button>
            </div>
        </section>
    )
}
