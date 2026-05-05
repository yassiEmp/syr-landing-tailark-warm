// Installed via Tailark registry: https://tailark.com/r/features-7.json
import { MessageCircleHeart, PenLine, Wind } from 'lucide-react'
import { StartCta } from '@/components/start-cta'

export default function FeaturesSection() {
    return (
        <section
            id="how-it-works"
            className="relative overflow-hidden py-20 md:py-32">
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute -left-32 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,var(--rose-light),transparent_70%)] opacity-50 blur-3xl" />
            </div>
            <div className="mx-auto max-w-5xl space-y-12 px-6 md:space-y-16">
                <div className="relative z-10 max-w-2xl">
                    <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--rose-dark)]">How it works</p>
                    <h2 className="mt-4 font-serif text-4xl font-medium leading-tight md:text-5xl">
                        Three things change. The rest stays the same.
                    </h2>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    <div className="space-y-4 rounded-2xl border border-[color:var(--rose-light)] bg-card p-7 shadow-sm shadow-[color:var(--rose-light)]/40">
                        <div className="flex size-10 items-center justify-center rounded-full bg-[color:var(--rose-light)] text-[color:var(--rose-dark)]">
                            <Wind className="size-5" />
                        </div>
                        <h3 className="font-serif text-xl font-medium leading-snug">
                            You don&apos;t have to convince your partner first.
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                            Start alone. Use SYR&apos;s private space to untangle what you actually feel — and figure out what to say — <em>before</em> you bring it to them. When you&apos;re ready, invite them in. Most partners join after they see the difference in how you&apos;re showing up.
                        </p>
                    </div>

                    <div className="space-y-4 rounded-2xl border border-[color:var(--rose-light)] bg-card p-7 shadow-sm shadow-[color:var(--rose-light)]/40">
                        <div className="flex size-10 items-center justify-center rounded-full bg-[color:var(--rose-light)] text-[color:var(--rose-dark)]">
                            <PenLine className="size-5" />
                        </div>
                        <h3 className="font-serif text-xl font-medium leading-snug">
                            Your words stay your words.
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                            SYR never edits or sends messages for you. Your message goes through exactly as you typed it. The AI just adds a translation underneath — what the underlying feeling probably was. Your partner reads both: what you said, and what you meant.
                        </p>
                    </div>

                    <div className="space-y-4 rounded-2xl border border-[color:var(--rose-light)] bg-card p-7 shadow-sm shadow-[color:var(--rose-light)]/40">
                        <div className="flex size-10 items-center justify-center rounded-full bg-[color:var(--rose-light)] text-[color:var(--rose-dark)]">
                            <MessageCircleHeart className="size-5" />
                        </div>
                        <h3 className="font-serif text-xl font-medium leading-snug">
                            When the conversation heats up, SYR slows it down.
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                            Rapid-fire messages. Short, sharp replies. The kind of pattern that ends in someone storming out of the room. SYR sees it before either of you do — and gives both of you space to breathe before the next message lands.
                        </p>
                    </div>
                </div>

                <div className="flex flex-col items-center gap-3 pt-4 text-center">
                    <StartCta size="lg" className="rounded-full bg-[color:var(--rose)] hover:bg-[color:var(--rose-dark)]">
                        <span>Try the private space — free</span>
                    </StartCta>
                    <p className="text-sm italic text-muted-foreground">
                        Five minutes alone with SYR before your next hard conversation. No partner needed. No card required.
                    </p>
                </div>
            </div>
        </section>
    )
}
