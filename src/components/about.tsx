export function About() {
    return (
        <section id="about" className="container mx-auto px-4 py-8 md:py-12 lg:py-24">
            <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
                <h2 className="font-bold text-3xl leading-[1.1] sm:text-3xl md:text-6xl">
                    About Me
                </h2>
                <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
                    I am a passionate developer with a deep understanding of the React ecosystem.
                    Over the last 8 years, I have worked on scalable architectures, performance optimization,
                    and delivering pixel-perfect user interfaces.
                </p>
            </div>
        </section>
    )
}
