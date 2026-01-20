import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function Experience() {
    return (
        <section id="experience" className="container mx-auto px-4 py-8 md:py-12 lg:py-24 space-y-8">
            <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
                <h2 className="font-bold text-3xl leading-[1.1] sm:text-3xl md:text-6xl">
                    Experience
                </h2>
                <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
                    A brief overview of my professional journey.
                </p>
            </div>
            <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Senior frontend Developer</CardTitle>
                        <CardDescription>Tech9 Pvt Ltd. | 2021 - Present</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-2">
                        <ul className="list-disc leading-normal ml-4 text-muted-foreground">
                            <li>Led a team of 5 developers to build a SaaS platform.</li>
                            <li>Improved performance by 40% using Next.js.</li>
                        </ul>
                        <div className="flex gap-2 mt-4 flex-wrap">
                            <Badge>React</Badge>
                            <Badge>Next.js</Badge>
                            <Badge>TypeScript</Badge>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Frontend Developer</CardTitle>
                        <CardDescription>Navyug Infosalutions Pvt Ltd. | 2018 - 2021</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-2">
                        <ul className="list-disc leading-normal ml-4 text-muted-foreground">
                            <li>Developed responsive websites for various clients.</li>
                            <li>Migrated legacy codebases to React.</li>
                        </ul>
                        <div className="flex gap-2 mt-4 flex-wrap">
                            <Badge>JavaScript</Badge>
                            <Badge>Redux</Badge>
                            <Badge>CSS3</Badge>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </section>
    )
}
