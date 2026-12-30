/** Everything you are likely to edit lives here. */

export const STUDIO_NAME = 'Blankmark Studio'

/** PLACEHOLDER: paste the full https:// Calendly link. Until it starts with https://, the booking section shows a marked placeholder. */
export const BOOKING_URL = '[your Calendly link]'

export const oneTimeOffers = [
  {
    name: 'Starter',
    price: '$750',
    unit: 'one-time',
    scope: 'One workflow',
    detail: 'Up to 3 connected apps.',
    delivery: '5 business days',
  },
  {
    name: 'Standard',
    price: '$2,000',
    unit: 'one-time',
    scope: 'Up to 3 linked workflows',
    detail: 'Documentation included.',
    delivery: '10 business days',
  },
  {
    name: 'Agency sprint',
    price: '$3,000',
    unit: 'one-time, total',
    scope: 'One system, installed for 3 of your clients',
    detail: 'The price covers all three installations.',
    delivery: '10 business days',
  },
]

export const terms = [
  ['Payment', '50% upfront'],
  ['Revisions', 'One round included'],
  ['Start', 'Once we have account access'],
  ['Software and API fees', 'Paid directly by the client, including n8n hosting'],
]

export const steps = [
  {
    name: 'Walkthrough',
    you: 'Bring one thing a client keeps asking for.',
    we: 'Show you a working build and tell you which offer fits.',
    client: 'Nothing yet',
  },
  {
    name: 'Scope',
    you: 'Agree the scope, pay 50% and arrange account access.',
    we: 'Name the workflows, the connected apps and the delivery date.',
    client: 'Your proposal, at your price',
  },
  {
    name: 'Build',
    you: 'Test it and send one round of changes.',
    we: 'Build it, connect it and make those changes.',
    client: 'Progress updates from you',
  },
  {
    name: 'Handover',
    you: 'Introduce the system to your client.',
    we: 'Stay out of the room.',
    client: null, // shows the visitor's agency name
  },
]

export const faqs = [
  {
    q: 'Will my client know you built it?',
    a: 'Not from us. The system carries your agency’s name, and you handle every conversation with the client.',
  },
  {
    q: 'What counts as a connected app?',
    a: 'Any tool the workflow reads from or writes to: a website form, a CRM, an inbox, a team chat. A form that feeds a CRM and posts to a chat channel uses three.',
  },
  {
    q: 'When does the delivery clock start?',
    a: 'When we have access to every account the build needs. Collecting logins is often the slowest part, so it helps to ask your client early.',
  },
  {
    q: 'Can the Agency sprint cover three different systems?',
    a: 'No. It’s one system installed for three clients, each connected to that client’s own accounts. Different systems are separate builds.',
  },
  {
    q: 'What will my client pay besides your fee?',
    a: 'Their own software subscriptions, API usage and n8n hosting, paid directly to those providers. n8n is the tool the automations run on.',
  },
  {
    q: 'What happens if something breaks after handover?',
    a: 'The Care plan covers monitoring, fixes and up to 3 hours of changes per month. It’s $300 a month for each client installation.',
  },
]
