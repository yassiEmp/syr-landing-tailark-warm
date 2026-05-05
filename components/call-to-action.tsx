// Installed via Tailark registry: https://tailark.com/r/call-to-action-1.json
import { StartCta } from '@/components/start-cta'

export default function CallToAction() {
    return (
        <section className="relative overflow-hidden py-20 md:py-32">
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute left-1/2 top-1/2 h-[700px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,var(--rose-light),transparent_70%)] opacity-70 blur-3xl" />
            </div>
            <div className="mx-auto max-w-3xl px-6">
                <div className="text-center">
                    <h2 className="text-balance font-serif text-4xl font-medium leading-[1.05] md:text-6xl">
                        Us against the problem.
                        <br />
                        <span className="italic text-[color:var(--rose-dark)]">Not us against each other.</span>
                    </h2>

                    <p className="mt-8 text-base text-muted-foreground md:text-lg">
                        Five minutes. No partner required. No card required.
                    </p>

                    <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                        <p>Open the private space. Type the thing you&apos;ve been holding in. See what comes back.</p>
                        <p>If it&apos;s not the thing you needed, close the tab. We won&apos;t email you. We won&apos;t follow you around the internet. You&apos;ll have lost five minutes.</p>
                        <p className="text-foreground">If it is — you&apos;ll know.</p>
                    </div>

                    <div className="mt-12 flex flex-wrap justify-center gap-4">
                        <StartCta size="lg" className="rounded-full bg-[color:var(--rose)] px-10 hover:bg-[color:var(--rose-dark)]">
                            <span>Start free →</span>
                        </StartCta>
                    </div>

                    <p className="mx-auto mt-12 max-w-xl text-sm italic text-muted-foreground">
                        A small project, built carefully, for people who still believe their relationship is worth one more honest conversation.
                    </p>
                </div>
            </div>
        </section>
    )
}
