import { NavBar } from "@/components/nav-bar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Experience } from "@/components/experience"
import { Contact } from "@/components/contact"

export default function Home() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <NavBar />
            <div className="flex flex-col gap-16 md:gap-24">
                <Hero />
                <About />
                <Experience />
                <Contact />
            </div>
            <footer className="py-6 md:px-8 md:py-0 border-t">
                <div className="container mx-auto px-4 flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
                    <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
                        Built by Shivendra. The source code is available on GitHub.
                    </p>
                </div>
            </footer>
        </main>
    );
}
