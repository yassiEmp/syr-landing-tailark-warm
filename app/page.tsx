import Link from 'next/link'
import HeroSection from '@/components/hero-section'
import ContentSection from '@/components/content-1'
import FeaturesSection from '@/components/features-7'
import Features from '@/components/features-4'
import TestimonialsSection from '@/components/testimonials'
import LogoCloud from '@/components/logo-cloud'
import Pricing from '@/components/pricing'
import FAQs from '@/components/faqs-2'
import CallToAction from '@/components/call-to-action'
import Footer from '@/components/footer'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />

      {/* Section 2 — The Mirror */}
      <ContentSection />

      {/* Section 3 — The Turn */}
      <section className="relative py-20 md:py-32">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif text-4xl font-medium leading-tight md:text-5xl">
            Therapy is one hour a week.
            <br />
            <span className="italic text-[color:var(--rose-dark)]">You have the other 167.</span>
          </h2>
          <div className="mx-auto mt-10 max-w-2xl space-y-5 text-left text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>
              The fights don&apos;t happen in the therapist&apos;s office. They happen at 11pm. In the car. Over text, while you&apos;re at work and they&apos;re three time zones away. The moment you actually need help is the moment no help is there.
            </p>
            <p className="text-foreground">That&apos;s the gap SYR fills.</p>
            <p>
              It&apos;s not a course. It&apos;s not a quiz. It&apos;s not a &ldquo;daily question&rdquo; you&apos;ll forget about by Thursday.
            </p>
            <p>
              It&apos;s a third voice in the room — quiet, neutral, never on either side — that catches the moment a conversation starts to break, and helps both of you find your way back.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4 — How It Works */}
      <FeaturesSection />

      {/* Section 5 — What SYR is for */}
      <Features />

      {/* Section 6 — What SYR is NOT */}
      <TestimonialsSection />

      {/* Section 7 — Privacy Promise */}
      <section className="relative py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif text-4xl font-medium leading-tight md:text-5xl">
            What you say in private stays private.
            <br />
            <span className="italic text-[color:var(--rose-dark)]">Full stop.</span>
          </h2>
          <div className="mx-auto mt-10 max-w-2xl space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>
              SYR has a private space — just you and the AI. Your partner can never see it. Not in the app. Not by accident. Not if they ask. Not if a feature changes. The architecture itself prevents it.
            </p>
            <p>
              Your couple chat is encrypted in transit. We don&apos;t sell your data. We don&apos;t train models on your conversations. You can delete everything, anytime, in one tap.
            </p>
            <Link
              href="#"
              className="inline-block text-[color:var(--rose-dark)] underline-offset-4 hover:underline">
              Read the privacy notes →
            </Link>
          </div>
        </div>
      </section>

      {/* Section 8 — Social Proof */}
      <LogoCloud />

      {/* Section 9 — Pricing */}
      <Pricing />

      {/* Section 10 — FAQ */}
      <FAQs />

      {/* Section 11 — Final CTA */}
      <CallToAction />

      <Footer />
    </div>
  )
}
