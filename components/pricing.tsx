// Installed via Tailark registry: https://tailark.com/r/pricing-2.json
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { StartCta } from '@/components/start-cta'
import { Check } from 'lucide-react'

const freeFeatures = [
    'Couple chat (real-time, both partners)',
    'Private space — just you and the AI',
    'Unlimited text messages, attachments',
]

const proFeatures = [
    'Everything in Free',
    'AI mediator inside the couple chat — translates messages so your partner reads what you meant',
    'Emotion translation — softer rewordings, suggested before you hit send',
    'Guided conflict-resolution sessions — six stages, ends with a real agreement',
    'Private AI conversations — process before you speak',
]

const maxFeatures = [
    'Everything in Pro',
    'Voice messaging — so tone comes back into the conversation',
    'AI-mediated voice calls — turn-taking enforced, escalation caught live',
    'Weekly appreciation sessions — the small habit that compound-interests into a relationship',
]

export default function Pricing() {
    return (
        <section
            id="pricing"
            className="relative py-20 md:py-32">
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute right-0 top-1/3 h-[500px] w-[500px] rounded-full bg-[radial-gradient(closest-side,var(--rose-light),transparent_70%)] opacity-50 blur-3xl" />
            </div>
            <div className="mx-auto max-w-6xl px-6">
                <div className="mx-auto max-w-2xl space-y-5 text-center">
                    <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--rose-dark)]">Pricing</p>
                    <h2 className="text-balance font-serif text-4xl font-medium leading-tight md:text-5xl">
                        Less than one therapy session a month. Available the other 167 hours of the week.
                    </h2>
                </div>

                <div className="mt-14 grid gap-6 md:mt-20 md:grid-cols-3">
                    <Card className="flex flex-col border-[color:var(--rose-light)] bg-card shadow-sm shadow-[color:var(--rose-light)]/40">
                        <CardHeader>
                            <CardTitle className="font-serif text-2xl font-medium">Free</CardTitle>
                            <span className="my-3 block font-serif text-3xl font-semibold">
                                $0 <span className="text-base font-normal text-muted-foreground">· forever</span>
                            </span>
                            <CardDescription className="text-sm italic">For couples who just want to start talking again.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <hr className="border-dashed border-[color:var(--rose-light)]" />
                            <ul className="space-y-3 text-sm">
                                {freeFeatures.map((item, index) => (
                                    <li key={index} className="flex items-start gap-2">
                                        <Check className="mt-0.5 size-4 shrink-0 text-[color:var(--rose-dark)]" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                        <CardFooter className="mt-auto">
                            <StartCta variant="outline" className="w-full border-[color:var(--rose)] text-[color:var(--rose-dark)] hover:bg-[color:var(--rose-light)]">
                                <span>Start free →</span>
                            </StartCta>
                        </CardFooter>
                    </Card>

                    <Card className="relative border-[color:var(--rose)] bg-card shadow-lg shadow-[color:var(--rose-light)]/60 ring-1 ring-[color:var(--rose-light)]">
                        <span className="absolute inset-x-0 -top-3 mx-auto flex h-6 w-fit items-center rounded-full bg-[color:var(--rose)] px-3 py-1 text-xs font-medium text-white">
                            Most chosen
                        </span>
                        <div className="flex flex-col">
                            <CardHeader>
                                <CardTitle className="font-serif text-2xl font-medium">Relation Pro</CardTitle>
                                <span className="my-3 block font-serif text-3xl font-semibold">
                                    $9.99<span className="text-base font-normal text-muted-foreground">/month · billed yearly</span>
                                </span>
                                <CardDescription className="text-sm italic">For couples who want the AI in the room. 7-day free trial.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <hr className="border-dashed border-[color:var(--rose-light)]" />
                                <ul className="space-y-3 text-sm">
                                    {proFeatures.map((item, index) => (
                                        <li key={index} className="flex items-start gap-2">
                                            <Check className="mt-0.5 size-4 shrink-0 text-[color:var(--rose-dark)]" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                            <CardFooter>
                                <StartCta className="w-full bg-[color:var(--rose)] hover:bg-[color:var(--rose-dark)]">
                                    <span>Start 7-day free trial →</span>
                                </StartCta>
                            </CardFooter>
                        </div>
                    </Card>

                    <Card className="flex flex-col border-[color:var(--rose-light)] bg-card shadow-sm shadow-[color:var(--rose-light)]/40">
                        <CardHeader>
                            <CardTitle className="font-serif text-2xl font-medium">Relation Max</CardTitle>
                            <span className="my-3 block font-serif text-3xl font-semibold">
                                $20<span className="text-base font-normal text-muted-foreground">/month · billed yearly</span>
                            </span>
                            <CardDescription className="text-sm italic">For couples doing the deeper work. 7-day free trial.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <hr className="border-dashed border-[color:var(--rose-light)]" />
                            <ul className="space-y-3 text-sm">
                                {maxFeatures.map((item, index) => (
                                    <li key={index} className="flex items-start gap-2">
                                        <Check className="mt-0.5 size-4 shrink-0 text-[color:var(--rose-dark)]" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                        <CardFooter className="mt-auto">
                            <StartCta variant="outline" className="w-full border-[color:var(--rose)] text-[color:var(--rose-dark)] hover:bg-[color:var(--rose-light)]">
                                <span>Start 7-day free trial →</span>
                            </StartCta>
                        </CardFooter>
                    </Card>
                </div>

                <p className="mx-auto mt-10 max-w-2xl text-center text-sm italic text-muted-foreground">
                    Cancel anytime. We don&apos;t dark-pattern. You can pause your subscription anytime. We don&apos;t bury the cancel button. If SYR isn&apos;t the thing that helps — we&apos;d rather you leave easily than stay angrily.
                </p>

            </div>
        </section>
    )
}
