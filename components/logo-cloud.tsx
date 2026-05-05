// Installed via Tailark registry: https://tailark.com/r/logo-cloud-1.json
const quotes = [
    '"I’m utterly alone in a house full of people."',
    '"I just can’t keep my feelings bottled for very long, so every time it comes to the top we have this fight. The same fight. Every time."',
    '"I’d like to have a civil conversation with him about it, but I’m afraid it will turn into an argument and get pinned on me."',
    '"I can’t afford therapy."',
    '"I just want it to end differently."',
]

export default function LogoCloud() {
    return (
        <section className="relative bg-background py-20 md:py-32">
            <div className="mx-auto max-w-5xl px-6">
                <div className="mx-auto max-w-2xl space-y-5 text-center">
                    <h2 className="font-serif text-4xl font-medium leading-tight md:text-5xl">
                        We didn&apos;t make this up.
                    </h2>
                    <p className="text-balance text-base leading-relaxed text-muted-foreground md:text-lg">
                        Before we wrote a single line of code, we read 225+ real conversations between couples in pain. Reddit. Forums. Old TalkAboutMarriage threads from 2011 that still get replies today. Every feature in SYR exists because someone, somewhere, posted at 2am about exactly this moment.
                    </p>
                </div>

                <p className="mx-auto mt-12 max-w-xl text-center text-sm uppercase tracking-[0.18em] text-[color:var(--rose-dark)]">
                    A few of the things we read
                </p>

                <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {quotes.map((q, i) => (
                        <blockquote
                            key={i}
                            className="rounded-2xl border border-[color:var(--rose-light)] bg-card/60 p-6 font-serif text-base italic leading-snug text-foreground shadow-sm shadow-[color:var(--rose-light)]/40">
                            {q}
                        </blockquote>
                    ))}
                </div>

                <div className="mx-auto mt-12 max-w-2xl space-y-4 text-center">
                    <p className="text-base text-foreground">
                        If any of these were yours, they could have been. SYR is for you.
                    </p>
                    <p className="text-sm italic text-muted-foreground">
                        Built with input from licensed couples therapists. Reviewed for safety. Designed to know when to step back and refer you to a real human.
                    </p>
                </div>
            </div>
        </section>
    )
}
