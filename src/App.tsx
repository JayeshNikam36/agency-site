import { useState } from 'react'
import { AGENCY_DEFAULT, AGENCY_MAX, displayAgency, limitAgencyInput } from '@/agency'
import Demo from '@/components/Demo'
import { ActionLink, AgencyTag } from '@/components/ui'
import { BOOKING_URL, STUDIO_NAME, faqs, oneTimeOffers, steps, terms } from '@/content'

const NAV = [
  ['#demo', 'Demo'],
  ['#process', 'Process'],
  ['#pricing', 'Pricing'],
  ['#faq', 'FAQ'],
]

export default function App() {
  const [input, setInput] = useState('')
  const agency = displayAgency(input)

  return (
    <>
      <a
        href="#main"
        className="fixed start-4 top-2 z-20 -translate-y-20 rounded-md bg-ink px-4 py-2 font-bold text-page focus:translate-y-0"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-10 border-b border-rule bg-page">
        <div className="shell flex min-h-14 items-center justify-between gap-4">
          <a href="#main" className="py-2 font-bold whitespace-nowrap">
            {STUDIO_NAME}
          </a>
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex gap-2">
              {NAV.map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="block px-3 py-2 text-[0.9375rem] font-medium underline-offset-4 hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href="#book"
            className="press inline-flex min-h-10 items-center rounded-md bg-ink px-4 text-[0.9375rem] font-bold whitespace-nowrap text-page"
          >
            <span>
              Book<span className="max-[22.4rem]:hidden"> a walkthrough</span>
            </span>
          </a>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="outline-none">
        <Hero agency={agency} input={input} onInput={setInput} />
        <Problem />
        <Demo agency={agency} />
        <Process agency={agency} />
        <Pricing />
        <Faq />
        <Booking agency={agency} />
      </main>

      <footer className="on-inverse border-t border-rule-inverse bg-inverse text-on-inverse">
        <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-8">
          <p className="font-bold">{STUDIO_NAME}</p>
          <ul className="-mx-2 flex flex-wrap">
            {NAV.map(([href, label]) => (
              <li key={href}>
                <a href={href} className="block px-2 py-2.5 text-on-inverse-muted underline-offset-4 hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </>
  )
}

function Hero({ agency, input, onInput }: { agency: string; input: string; onInput: (value: string) => void }) {
  const size = input.length > 18 ? 'text-xl sm:text-3xl' : input.length > 11 ? 'text-2xl sm:text-4xl' : 'text-3xl sm:text-5xl'
  return (
    <section className="shell pt-10 pb-20 md:pt-16 md:pb-28">
      <h1 className="display-type text-display">Automation builds with your name on them</h1>
      <div className="mt-7 flex flex-col gap-7 sm:items-start md:mt-9">
        <p className="max-w-[52ch] text-lead text-ink-muted">
          White-label automation for marketing agencies. We build the system, you put your name on it, and your client
          only ever deals with you.
        </p>
        <ActionLink href="#book">Book a 15-minute walkthrough</ActionLink>
      </div>

      <div className="mt-12 overflow-hidden rounded-lg border-2 border-rule-strong bg-sheet md:mt-14">
        <div className="bg-accent px-4 pt-4 pb-4 sm:px-6 sm:pt-5">
          <label htmlFor="agency" className="label-type block">
            Type your agency’s name
          </label>
          <input
            id="agency"
            name="agency"
            type="text"
            value={input}
            onChange={(event) => onInput(limitAgencyInput(event.target.value))}
            maxLength={AGENCY_MAX}
            placeholder={AGENCY_DEFAULT}
            autoComplete="organization"
            spellCheck={false}
            aria-describedby="agency-note"
            className={`display-type mt-2 h-16 w-full rounded-sm border-2 border-ink bg-sheet px-3 tracking-[-0.02em] placeholder:text-ink-muted placeholder:opacity-100 focus-visible:outline-offset-0 sm:h-20 sm:px-4 ${size}`}
          />
          <p id="agency-note" className="mt-2.5 text-[0.9375rem]">
            It appears on the demo below. Nothing is saved or sent.
          </p>
        </div>
        <dl className="grid border-t-2 border-rule-strong md:grid-cols-[5fr_4fr_4fr]">
          <Cell term="Contents">Lead routing, team alerts and draft replies</Cell>
          <Cell term="Delivery">5 or 10 business days</Cell>
          <Cell term="Label reads">
            <bdi className="wrap-anywhere">{agency}</bdi>
          </Cell>
        </dl>
      </div>
    </section>
  )
}

function Cell({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="border-rule px-4 py-4 not-first:border-t sm:px-6 md:not-first:border-s md:not-first:border-t-0">
      <dt className="label-type text-ink-muted">{term}</dt>
      <dd className="mt-1 font-semibold">{children}</dd>
    </div>
  )
}

const OPTIONS = [
  ['Say no', 'The client asks someone else, and that someone may sell marketing too.'],
  ['Hire for it', 'You take on a salary before you know the work will keep coming.'],
  ['Refer them out', 'You introduce your client to a company that isn’t yours.'],
]

function Problem() {
  return (
    <section aria-labelledby="problem-title" className="border-t border-rule">
      <div className="shell grid gap-x-16 gap-y-10 py-20 md:py-32 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
        <h2 id="problem-title" className="display-type max-w-[15ch] text-title">
          Your client wants automation. You sell marketing.
        </h2>
        <div>
          <dl>
            {OPTIONS.map(([term, text]) => (
              <div key={term} className="grid gap-x-8 gap-y-1 border-t border-rule py-5 sm:grid-cols-[9rem_minmax(0,1fr)]">
                <dt className="text-heading font-bold">{term}</dt>
                <dd className="max-w-[44ch] text-ink-muted sm:pt-0.5">{text}</dd>
              </div>
            ))}
          </dl>
          <p className="border-t-2 border-rule-strong pt-6 text-lead font-semibold">
            Or sell it as yours. We build it, you keep the client, and you set the price they pay.
          </p>
        </div>
      </div>
    </section>
  )
}

function Process({ agency }: { agency: string }) {
  return (
    <section id="process" aria-labelledby="process-title" className="shell py-20 md:py-32">
      <h2 id="process-title" className="display-type max-w-[17ch] text-title">
        Who does what, and what your client sees
      </h2>
      <ol className="mt-12 border-t-2 border-rule-strong md:mt-16">
        {steps.map((step, index) => (
          <li
            key={step.name}
            className="grid gap-x-8 gap-y-5 border-b border-rule py-7 md:grid-cols-[minmax(0,3fr)_minmax(0,3fr)_minmax(0,3fr)_minmax(0,3fr)] md:py-9"
          >
            <h3 className="flex gap-3 text-heading font-bold">
              <span className="tabular-nums">{index + 1}</span>
              {step.name}
            </h3>
            <Duty who="You">{step.you}</Duty>
            <Duty who="We">{step.we}</Duty>
            <Duty who="Your client sees" strong>
              {step.client ?? (
                <>
                  A working system from <AgencyTag name={agency} />
                </>
              )}
            </Duty>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Duty({ who, strong, children }: { who: string; strong?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <p className="label-type text-ink-muted">{who}</p>
      <p className={`mt-1 max-w-[36ch] ${strong ? 'font-semibold' : ''}`}>{children}</p>
    </div>
  )
}

function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="border-t border-rule bg-sheet">
      <div className="shell py-20 md:py-32">
        <h2 id="pricing-title" className="display-type max-w-[16ch] text-title">
          Fixed prices, so you can quote yours
        </h2>
        <div className="mt-12 rounded-lg border-2 border-rule-strong md:mt-16">
          <ul>
            {oneTimeOffers.map((offer) => (
              <li
                key={offer.name}
                className="grid gap-x-8 gap-y-4 border-b border-rule px-4 py-7 sm:px-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,4fr)_minmax(0,2fr)_minmax(0,3fr)] lg:items-baseline lg:px-8 lg:py-9"
              >
                <h3 className="text-heading font-bold">{offer.name}</h3>
                <div>
                  <p className="font-semibold">{offer.scope}</p>
                  <p className="text-ink-muted">{offer.detail}</p>
                </div>
                <p>{offer.delivery}</p>
                <Price price={offer.price} unit={offer.unit} />
              </li>
            ))}
          </ul>
          <dl className="grid gap-x-8 gap-y-4 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,4fr)_minmax(0,2fr)_minmax(0,3fr)] lg:px-8">
            {terms.map(([term, text]) => (
              <div key={term}>
                <dt className="label-type text-ink-muted">{term}</dt>
                <dd className="mt-0.5">{text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-6 grid gap-x-8 gap-y-4 rounded-lg bg-well px-4 py-7 sm:px-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,6fr)_minmax(0,3fr)] lg:items-baseline lg:px-8">
          <h3 className="text-heading font-bold">Care plan</h3>
          <div>
            <p className="font-semibold">Monitoring, fixes and up to 3 hours of changes per month</p>
            <p className="text-ink-muted">Priced per client installation.</p>
          </div>
          <Price price="$300" unit="a month" />
        </div>
      </div>
    </section>
  )
}

function Price({ price, unit }: { price: string; unit: string }) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-2 lg:justify-end">
      <span className="display-type text-[2rem] leading-none tracking-[-0.03em] tabular-nums">{price}</span>
      <span className="text-ink-muted">{unit}</span>
    </p>
  )
}

function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-rule">
      <div className="shell grid gap-x-16 gap-y-10 py-20 md:py-32 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <h2 id="faq-title" className="display-type max-w-[12ch] text-title">
          Before you put your name on it
        </h2>
        <div className="border-t-2 border-rule-strong">
          {faqs.map(({ q, a }) => (
            <details key={q} className="group border-b border-rule">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lead font-semibold [&::-webkit-details-marker]:hidden">
                {q}
                <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 8h14" />
                  <path d="M8 1v14" className="group-open:hidden" />
                </svg>
              </summary>
              <p className="max-w-[62ch] pb-6 text-ink-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Booking({ agency }: { agency: string }) {
  return (
    <section id="book" aria-labelledby="book-title" className="on-inverse bg-inverse text-on-inverse">
      <div className="shell grid gap-x-16 gap-y-12 py-20 md:py-32 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
        <div>
          <h2 id="book-title" className="display-type max-w-[14ch] text-title">
            See it working in 15 minutes
          </h2>
          <p className="mt-6 max-w-[50ch] text-lead text-on-inverse-muted">
            Bring one thing a client keeps asking for. We’ll walk through a working build and tell you which offer fits,
            or that none of them does.
          </p>
        </div>
        <div className="rounded-lg bg-sheet p-5 text-ink sm:p-6">
          <p className="label-type text-ink-muted">Walkthrough for</p>
          <p className="mt-2 text-heading">
            <AgencyTag name={agency} />
          </p>
          <div className="mt-6">
            {BOOKING_URL.startsWith('https://') ? (
              <ActionLink href={BOOKING_URL}>Pick a time</ActionLink>
            ) : (
              <div className="rounded-md border-2 border-dashed border-ink-muted px-4 py-8">
                <p className="font-bold">[BOOKING CALENDAR]</p>
                <p className="mt-1 text-ink-muted">Placeholder. The scheduling link goes here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
