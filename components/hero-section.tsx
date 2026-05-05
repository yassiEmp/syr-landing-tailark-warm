// Installed via Tailark registry: https://tailark.com/r/hero-section-6.json
'use client'
import { Button } from '@/components/ui/button'
import { StartCta } from '@/components/start-cta'
import { Heart, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const menuItems = [
    { name: 'How it works', href: '#how-it-works' },
    { name: 'What SYR is for', href: '#what-syr-is-for' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
]

export default function HeroSection() {
    const [menuState, setMenuState] = useState(false)
    return (
        <>
            <header>
                <nav
                    data-state={menuState && 'active'}
                    className="fixed z-20 w-full border-b border-[color:var(--rose-light)] bg-background/80 backdrop-blur md:relative">
                    <div className="m-auto max-w-5xl px-6">
                        <div className="flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-4">
                            <div className="flex w-full justify-between lg:w-auto">
                                <Link
                                    href="/"
                                    aria-label="home"
                                    className="flex items-center gap-2">
                                    <Heart className="h-6 w-6 fill-[color:var(--rose)] text-[color:var(--rose)]" />
                                    <span className="font-serif text-xl tracking-tight">SYR</span>
                                </Link>

                                <button
                                    onClick={() => setMenuState(!menuState)}
                                    aria-label={menuState == true ? 'Close Menu' : 'Open Menu'}
                                    className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden">
                                    <Menu className="in-data-[state=active]:rotate-180 in-data-[state=active]:scale-0 in-data-[state=active]:opacity-0 m-auto size-6 duration-200" />
                                    <X className="in-data-[state=active]:rotate-0 in-data-[state=active]:scale-100 in-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200" />
                                </button>
                            </div>

                            <div className="bg-background in-data-[state=active]:block lg:in-data-[state=active]:flex mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border p-6 shadow-2xl shadow-[color:var(--rose-light)]/40 md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none">
                                <div className="lg:pr-4">
                                    <ul className="space-y-6 text-base lg:flex lg:gap-8 lg:space-y-0 lg:text-sm">
                                        {menuItems.map((item, index) => (
                                            <li key={index}>
                                                <Link
                                                    href={item.href}
                                                    className="text-muted-foreground hover:text-[color:var(--rose-dark)] block duration-150">
                                                    <span>{item.name}</span>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit lg:border-l lg:pl-6">
                                    <Button
                                        asChild
                                        variant="ghost"
                                        size="sm">
                                        <Link href="/sign-in">
                                            <span>Sign in</span>
                                        </Link>
                                    </Button>

                                    <StartCta size="sm">
                                        <span>Start free</span>
                                    </StartCta>
                                </div>
                            </div>
                        </div>
                    </div>
                </nav>
            </header>

            <main>
                <section className="relative overflow-hidden">
                    <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 -z-10">
                        <div className="absolute -top-32 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--rose-light),transparent_70%)] opacity-70 blur-3xl" />
                        <div className="absolute -bottom-40 right-0 h-[400px] w-[400px] rounded-full bg-[radial-gradient(closest-side,var(--rose-light),transparent_70%)] opacity-50 blur-3xl" />
                    </div>

                    <div className="relative mx-auto max-w-5xl px-6 pt-32 pb-24 lg:pt-40 lg:pb-32">
                        <div className="mx-auto max-w-3xl text-center">
                            <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--rose-light)] bg-background/60 px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-[color:var(--rose-dark)]">
                                <Heart className="size-3 fill-[color:var(--rose)] text-[color:var(--rose)]" />
                                Save Your Relationship
                            </span>

                            <h1 className="mt-8 text-balance font-serif text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
                                The opposite of fighting faster.
                                <br />
                                <span className="text-[color:var(--rose-dark)] italic">Us against the problem. Not us against each other.</span>
                            </h1>

                            <p className="mx-auto mt-8 max-w-2xl text-balance text-lg text-muted-foreground">
                                SYR is an AI mediator that lives inside your couple&apos;s chat. It catches the moment a conversation starts to spiral — and helps both of you say what you actually mean, before someone says something they can&apos;t take back.
                            </p>

                            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                                <StartCta size="lg" className="rounded-full px-8 bg-[color:var(--rose)] hover:bg-[color:var(--rose-dark)]">
                                    <span>Start free — no partner required</span>
                                </StartCta>
                                <Button
                                    asChild
                                    variant="ghost"
                                    size="lg"
                                    className="rounded-full text-[color:var(--rose-dark)]">
                                    <Link href="#how-it-works">
                                        <span>See how it works →</span>
                                    </Link>
                                </Button>
                            </div>

                            <p className="mt-8 text-sm italic text-muted-foreground">
                                Your partner doesn&apos;t have to download anything. You can start alone.
                            </p>

                            <p className="mt-12 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                                Built with couples therapists · Private by design · Free to start
                            </p>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}
