import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import Counter from '@/components/Counter'
import { AgencyTag } from '@/components/ui'

const loadBlurText = () => import('@/components/BlurText')
const BlurText = lazy(loadBlurText)

const NAV_HEIGHT = 56
const STAGES = [
  {
    title: 'A lead arrives',
    summary: 'Jordan Lee',
    caption: 'Someone fills in your client’s website form. The system picks it up, whether or not anyone is at their desk.',
  },
  {
    title: 'It gets triaged',
    summary: 'High priority',
    caption: 'It’s sorted by rules your client agreed to. Missing details are flagged, not guessed.',
  },
  {
    title: 'The team is alerted',
    summary: '#new-leads',
    caption: 'The right people hear about it in the chat they already use. The name on the alert is yours.',
  },
  {
    title: 'A person approves the reply',
    summary: '',
    caption: 'The draft waits. Nothing goes out until a person says yes, and right now that person is you.',
  },
]

const DRAFT = [
  'Hi Jordan,',
  'Thanks for asking about your kitchen remodel. Could you send us your ZIP code and two times that suit you for a visit?',
]
const WORD_FROM = { opacity: 0, y: 4, filter: 'blur(4px)' }
const WORD_TO = [{ opacity: 1, y: 0, filter: 'blur(0px)' }]

/** Scroll-driven only when motion is welcome and the whole ticket fits on screen. */
function canPin() {
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16
  const needed = (window.innerWidth >= 1024 ? 620 : 640) * rem
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.innerHeight >= needed
}

function usePinned() {
  const [pinned, setPinned] = useState(canPin)
  useEffect(() => {
    let { innerWidth: w, innerHeight: h } = window
    const onResize = () => {
      // Ignore small height changes: that is a mobile toolbar collapsing.
      if (window.innerWidth === w && Math.abs(window.innerHeight - h) < 160) return
      w = window.innerWidth
      h = window.innerHeight
      setPinned(canPin())
    }
    const onMotion = () => setPinned(canPin())
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    window.addEventListener('resize', onResize)
    query.addEventListener('change', onMotion)
    return () => {
      window.removeEventListener('resize', onResize)
      query.removeEventListener('change', onMotion)
    }
  }, [])
  return pinned
}

export default function Demo({ agency }: { agency: string }) {
  const pinned = usePinned()
  const trackRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const [stage, setStage] = useState(0)
  const [approved, setApproved] = useState(false)

  useEffect(() => {
    const track = trackRef.current
    if (!pinned || !track) return
    let frame = 0
    const update = () => {
      frame = 0
      const rect = track.getBoundingClientRect()
      const range = rect.height - (window.innerHeight - NAV_HEIGHT)
      const progress = Math.min(1, Math.max(0, (NAV_HEIGHT - rect.top) / range))
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`
      setStage(Math.min(STAGES.length - 1, Math.floor(progress * STAGES.length)))
      if (rect.top < window.innerHeight * 2) void loadBlurText()
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pinned])

  const jumpTo = (index: number) => {
    const track = trackRef.current
    if (!track) return
    const rect = track.getBoundingClientRect()
    const range = rect.height - (window.innerHeight - NAV_HEIGHT)
    window.scrollTo({ top: window.scrollY + rect.top - NAV_HEIGHT + ((index + 0.5) / STAGES.length) * range })
  }

  const bodies: ReactNode[] = [
    <Fields
      key="lead"
      rows={[
        ['Name', 'Jordan Lee'],
        ['Wants', 'Kitchen remodel'],
        ['Message', '“We’d like to start in spring. Can someone come and measure?”'],
      ]}
    />,
    <Fields
      key="triage"
      rows={[
        ['Service', 'Kitchen remodel, offered'],
        ['Priority', <strong key="p">High: asked for a visit</strong>],
        ['Missing', <strong key="m">ZIP code</strong>],
      ]}
    />,
    <div key="alert">
      <p className="label-type text-ink-muted">#new-leads</p>
      <p className="mt-2">
        <AgencyTag name={agency} />
      </p>
      <p className="mt-2 max-w-[46ch]">
        New high-priority lead: Jordan Lee, kitchen remodel. ZIP code is missing. A draft reply is ready for review.
      </p>
    </div>,
    <Draft
      key="draft"
      agency={agency}
      approved={approved}
      animate={pinned && stage === 3 && !approved}
      onToggle={() => setApproved((value) => !value)}
    />,
  ]

  const ticket = (
    <div className="w-full overflow-hidden rounded-lg border-2 border-rule-strong bg-sheet">
      <div className="flex items-center justify-between gap-4 px-4 py-2 sm:px-6 sm:py-3">
        <AgencyTag name={agency} className="min-w-0 truncate" />
        <span className="label-type shrink-0 text-ink-muted">Sample data</span>
      </div>
      <div className="h-1 bg-well" aria-hidden="true">
        <div
          ref={barRef}
          className={`h-full origin-left bg-ink ${pinned ? '' : 'hidden'}`}
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
      <ol>
        {STAGES.map((item, index) => {
          const open = !pinned || index === stage
          const done = pinned && index < stage
          const summary = index === 3 && approved ? 'Approved' : done ? item.summary : ''
          return (
            <li
              key={item.title}
              className={`border-t border-rule first:border-t-0 ${pinned ? '' : 'lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-3'}`}
            >
              <div>
              <h3 className="font-bold">
                {pinned ? (
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`stage-${index}`}
                    onClick={() => jumpTo(index)}
                    className="flex min-h-10 w-full items-center gap-3 px-4 py-1.5 lg:min-h-12 text-start hover:bg-page focus-visible:-outline-offset-3 sm:px-6"
                  >
                    <span className="w-4 shrink-0 tabular-nums">{index + 1}</span>
                    <span className={`shrink-0 ${open || done ? '' : 'font-medium text-ink-muted'}`}>{item.title}</span>
                    <span className="label-type ms-auto min-w-0 truncate text-ink-muted">{open ? '' : summary}</span>
                  </button>
                ) : (
                  <span className="flex gap-3 px-4 pt-5 text-heading sm:px-6">
                    <span className="w-4 shrink-0 tabular-nums">{index + 1}</span>
                    {item.title}
                  </span>
                )}
              </h3>
                {!pinned && <p className="max-w-[48ch] ps-11 pe-4 pt-1 text-ink-muted sm:ps-13">{item.caption}</p>}
              </div>
              <div
                id={`stage-${index}`}
                inert={!open}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className={`${pinned ? 'pt-1' : 'pt-4 lg:ps-6 lg:pt-5'} ps-11 pe-4 pb-4 sm:ps-13 sm:pe-6 lg:pb-5`}>
                    {bodies[index]}
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )

  return (
    <section id="demo" aria-labelledby="demo-title" className="bg-well pt-20 md:pt-28">
      <div className="shell">
        <h2 id="demo-title" className="display-type max-w-[18ch] text-title">
          Follow one lead from form to reply
        </h2>
        <p className="mt-5 max-w-[56ch] text-lead text-ink-muted">
          This is the kind of system you’d hand to a client. The lead is made up. The name on it is whatever you typed
          above.
        </p>
      </div>
      {pinned ? (
        <div ref={trackRef} className="relative mt-6 h-[380svh] md:mt-10">
          <div className="sticky top-14 flex h-[calc(100svh-3.5rem)] items-start pt-3 lg:items-center lg:pt-0">
            <div className="shell grid gap-3 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16">
              <div className="flex items-start gap-4 lg:block">
                <span aria-hidden="true" className="display-type block w-10 shrink-0 text-[3.5rem] leading-none lg:-ms-1 lg:w-auto lg:text-[9rem]">
                  <Counter value={stage + 1} fontSize="1em" intro={false} bounce={0} duration={0.45} motionBlur={false} fade={0} />
                </span>
                <p className="min-h-[4.25rem] max-w-[36ch] text-[0.9375rem] lg:mt-5 lg:min-h-[7.5rem] lg:text-lead">
                  {STAGES[stage].caption}
                </p>
              </div>
              {ticket}
            </div>
          </div>
        </div>
      ) : (
        <div className="shell mt-10 pb-20 md:pb-28">
          {ticket}
        </div>
      )}
    </section>
  )
}

function Fields({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-4 gap-y-2.5">
      {rows.map(([term, value]) => (
        <div key={term} className="contents">
          <dt className="label-type pt-0.5 text-ink-muted">{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

function Draft({
  agency,
  approved,
  animate,
  onToggle,
}: {
  agency: string
  approved: boolean
  animate: boolean
  onToggle: () => void
}) {
  return (
    <div>
      <div className="space-y-2">
        {DRAFT.map((text, index) =>
          animate ? (
            <Suspense key={text} fallback={<p>{text}</p>}>
              <BlurText
                text={text}
                trigger="load"
                delay={35}
                stepDuration={0.3}
                animationFrom={WORD_FROM}
                animationTo={WORD_TO}
                easing="easeOut"
              />
            </Suspense>
          ) : (
            <p key={index}>{text}</p>
          ),
        )}
      </div>
      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4">
        <p>Your client’s team</p>
        <p className="label-type min-w-0 text-ink-muted">
          Drafted by <bdi className="wrap-anywhere">{agency}</bdi>
        </p>
      </div>
      <div className="mt-3 flex items-center gap-x-4 lg:mt-4">
        <button
          type="button"
          onClick={onToggle}
          className={`press min-h-11 shrink-0 rounded-md border-2 px-4 font-bold sm:px-5 ${
            approved ? 'border-ink bg-sheet hover:bg-page' : 'border-accent bg-accent hover:border-accent-hover hover:bg-accent-hover'
          }`}
        >
          {approved ? 'Undo approval' : 'Approve reply'}
        </button>
        <p role="status" className="min-w-0 text-sm leading-snug sm:text-base">
          {approved ? 'Approved. A live build would now send it.' : ''}
        </p>
      </div>
    </div>
  )
}
