// Installed via Tailark registry: https://tailark.com/r/content-1.json
export default function ContentSection() {
    return (
        <section className="relative py-20 md:py-32">
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,var(--rose-light),transparent_70%)] opacity-40 blur-3xl" />
            </div>
            <div className="mx-auto max-w-5xl space-y-10 px-6 md:space-y-16">
                <div className="mx-auto max-w-2xl text-center">
                    <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--rose-dark)]">The quiet part out loud</p>
                    <h2 className="relative z-10 mt-4 font-serif text-4xl font-medium leading-tight md:text-5xl">
                        You can already script how this ends.
                    </h2>
                </div>
                <div className="grid gap-10 sm:grid-cols-2 md:gap-12 lg:gap-20">
                    <div className="relative space-y-5 text-lg leading-relaxed text-muted-foreground">
                        <p>You bring it up — carefully, this time.</p>
                        <p>They go quiet. Or defensive. Or both.</p>
                        <p>
                            You explain it again, in different words. They say <em className="text-foreground">&ldquo;of course you&apos;d make this about yourself.&rdquo;</em> You feel that familiar sentence land in your chest.
                        </p>
                        <p>
                            By midnight you&apos;re texting things you&apos;ll regret tomorrow. By Tuesday, you&apos;re walking on eggshells. By next week, you&apos;re back here — same fight, different costume.
                        </p>
                    </div>

                    <div className="relative space-y-5 text-lg leading-relaxed text-muted-foreground">
                        <p>You&apos;re not crazy. You&apos;re not too sensitive. You&apos;re not &ldquo;starting things.&rdquo;</p>
                        <p className="text-foreground">
                            You&apos;re just two people who love each other and forgot how to land a sentence.
                        </p>

                        <div className="pt-6">
                            <blockquote className="border-l-4 border-[color:var(--rose)] pl-5">
                                <p className="font-serif text-xl italic leading-snug text-foreground md:text-2xl">
                                    &ldquo;I&apos;d better off just talk to my cat or a tree hole.&rdquo;
                                </p>
                                <cite className="mt-3 block text-sm not-italic text-muted-foreground">
                                    — a woman on r/Marriage, talking about her husband
                                </cite>
                            </blockquote>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
