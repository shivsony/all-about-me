import { Button } from "@/components/ui/button"

export function Contact() {
    return (
        <section id="contact" className="container mx-auto px-4 py-12 md:py-24 lg:py-32">
            <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
                <h2 className="font-bold text-3xl leading-[1.1] sm:text-3xl md:text-6xl">
                    Get in Touch
                </h2>
                <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
                    I am always open to discussing new projects, creative ideas or opportunities to be part of your visions.
                </p>
                <Button size="lg" className="mt-4">
                    Send me an email
                </Button>
            </div>
        </section>
    )
}
