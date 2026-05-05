// Installed via Tailark registry: https://tailark.com/r/footer-4.json
import Link from 'next/link'
import { Heart } from 'lucide-react'

const links = [
    { title: 'How it works', href: '#how-it-works' },
    { title: 'Pricing', href: '#pricing' },
    { title: 'FAQ', href: '#faq' },
    { title: 'Privacy', href: '#' },
    { title: 'Terms', href: '#' },
]

export default function FooterSection() {
    return (
        <footer className="border-t border-[color:var(--rose-light)] py-12">
            <div className="mx-auto max-w-5xl px-6">
                <div className="flex flex-wrap items-center justify-between gap-6">
                    <Link
                        href="/"
                        className="flex items-center gap-2">
                        <Heart className="h-5 w-5 fill-[color:var(--rose)] text-[color:var(--rose)]" />
                        <span className="font-serif text-lg">SYR</span>
                    </Link>
                    <div className="flex flex-wrap justify-center gap-6 text-sm">
                        {links.map((link, index) => (
                            <Link
                                key={index}
                                href={link.href}
                                className="text-muted-foreground hover:text-[color:var(--rose-dark)] block duration-150">
                                <span>{link.title}</span>
                            </Link>
                        ))}
                    </div>
                    <span className="text-muted-foreground block w-full text-center text-sm md:w-auto md:text-right">
                        © {new Date().getFullYear()} SYR · Save Your Relationship
                    </span>
                </div>
            </div>
        </footer>
    )
}
