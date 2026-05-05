// Installed via Tailark registry: https://tailark.com/r/faqs-2.json
'use client'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

export default function FAQsTwo() {
    const faqItems = [
        {
            id: 'item-1',
            question: 'What if my partner won’t use it?',
            answer:
                'You can use SYR alone. The private space is yours — your partner doesn’t see it and doesn’t need an account for you to start. Many users tell us their partner joined a few weeks later, after noticing they were communicating differently. You can’t force someone to change. But you can change yourself, and let curiosity do the rest.',
        },
        {
            id: 'item-2',
            question: 'Is this therapy?',
            answer:
                'No. SYR is a communication tool. We help you talk. We don’t diagnose, treat, or replace a licensed professional. If something serious surfaces — abuse, crisis, a mental-health emergency — SYR will tell you so directly and point you to real help.',
        },
        {
            id: 'item-3',
            question: 'Will the AI take sides?',
            answer:
                'No. The mediator is built on a hard rule of neutrality. It will never assign blame, declare a winner, or recommend separation. If you want a tool that confirms you were right — this is the wrong product.',
        },
        {
            id: 'item-4',
            question: 'Does my partner see what I say in the private space?',
            answer:
                'Never. The private channel is scoped to your account at the database level. There is no UI, no setting, no edge case where your partner can read it. Even if they ask SYR’s AI directly in the couple chat, the AI cannot access it.',
        },
        {
            id: 'item-5',
            question: 'What if we’ve already tried therapy and it didn’t work?',
            answer:
                'A lot of our users say exactly that. SYR isn’t trying to replace what therapy does. It’s trying to fill the time when therapy isn’t there — the random Tuesday at 11pm when the fight actually happens. Some couples use SYR alongside their therapist. Some come to SYR after giving up on therapy entirely. Both work.',
        },
        {
            id: 'item-6',
            question: 'Is it safe to use AI for something this personal?',
            answer:
                'Honest answer: that’s the right question to ask. Your conversations are encrypted in transit and at rest. We don’t sell your data. We don’t train on your messages. The AI is configured to never fabricate quotes from your partner, never push you toward a verdict, and to step back the moment something serious surfaces. If you ever want to leave, you can delete everything in one tap.',
        },
        {
            id: 'item-7',
            question: 'How is this different from ChatGPT?',
            answer:
                'ChatGPT gives you generic advice when you describe a fight to it. SYR sits inside the actual conversation between you and your partner — translating in real time, catching escalation, structuring guided sessions. ChatGPT is a search engine for feelings. SYR is a mediator in the room.',
        },
        {
            id: 'item-8',
            question: 'What does SYR stand for?',
            answer:
                'Save Your Relationship. We named it that on purpose. We didn’t want a clever, abstract name. We wanted the name to do the same job the product does: name the thing out loud.',
        },
    ]

    return (
        <section
            id="faq"
            className="py-20 md:py-28">
            <div className="mx-auto max-w-5xl px-4 md:px-6">
                <div className="mx-auto max-w-xl text-center">
                    <h2 className="text-balance font-serif text-4xl font-medium leading-tight md:text-5xl">
                        Honest answers to the honest questions.
                    </h2>
                </div>

                <div className="mx-auto mt-12 max-w-2xl">
                    <Accordion
                        type="single"
                        collapsible
                        className="w-full rounded-2xl border border-[color:var(--rose-light)] bg-card px-8 py-3 shadow-sm shadow-[color:var(--rose-light)]/40">
                        {faqItems.map((item) => (
                            <AccordionItem
                                key={item.id}
                                value={item.id}
                                className="border-dashed border-[color:var(--rose-light)]">
                                <AccordionTrigger className="cursor-pointer text-left font-serif text-base hover:no-underline md:text-lg">
                                    {item.question}
                                </AccordionTrigger>
                                <AccordionContent>
                                    <p className="text-base leading-relaxed text-muted-foreground">{item.answer}</p>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    )
}
