// All prices are in US dollars. CNY is shown as an approximate conversion.
export const CNY_RATE = 7.1

// What the client wants built. Each product has three tiers: build price + optional monthly care.
export const offerings = [
  {
    id: 'custom',
    label: 'Custom web app',
    short: 'Any business tool',
    tiers: [
      { build: 1290, care: 129, weeks: [2, 3], features: ['Up to 5 screens', 'Responsive on phone and desktop', 'Contact or enquiry form', 'Hosting setup and launch'] },
      { build: 3490, care: 290, weeks: [4, 6], features: ['Up to 15 screens', 'User sign-in and roles', 'Database and admin panel', '1 integration (payments, CRM or email)'] },
      { build: 7900, care: 690, weeks: [8, 12], features: ['Unlimited screens', 'Multiple user types and permissions', 'Up to 4 integrations', 'Reports and data exports'] },
    ],
  },
  {
    id: 'commerce',
    label: 'Commerce',
    short: 'Shop and social selling',
    tiers: [
      { build: 1490, care: 149, weeks: [2, 3], features: ['Online shop up to 50 products', 'Card and wallet payments', 'Order list and email receipts', 'Hosting setup and launch'] },
      { build: 3900, care: 349, weeks: [4, 6], features: ['Unlimited products', 'Post once to 4 social channels', 'Sales dashboard by channel', 'Discount codes and stock alerts'] },
      { build: 8500, care: 790, weeks: [8, 12], features: ['Multiple stores or languages', 'Marketplace and ERP connections', 'Custom checkout flows', 'Advanced sales reporting'] },
    ],
  },
  {
    id: 'support',
    label: 'AI support app',
    short: 'After-sales and service',
    tiers: [
      { build: 1890, care: 179, weeks: [3, 4], features: ['AI assistant trained on 1 product guide', 'Customer product and warranty page', 'Hand-off to a human by email', 'Hosting setup and launch'] },
      { build: 4500, care: 390, weeks: [5, 7], features: ['Up to 20 product guides', 'Maintenance checklists and reminders', 'Service tickets with full history', 'Sale records linked automatically'] },
      { build: 9500, care: 890, weeks: [9, 13], features: ['Unlimited products and guides', 'Technician app and scheduling', 'CRM or helpdesk integration', 'Answer quality reports'] },
    ],
  },
  {
    id: 'documents',
    label: 'AI document assistant',
    short: 'Search company files',
    tiers: [
      { build: 1690, care: 159, weeks: [2, 4], features: ['Up to 500 documents', 'Ask questions in plain language', 'Every answer links to its source', 'Hosting setup and launch'] },
      { build: 4200, care: 369, weeks: [5, 7], features: ['Up to 10,000 documents', 'Connect Google Drive or OneDrive', 'Team sign-in and folder access', 'Chinese and English questions'] },
      { build: 8900, care: 820, weeks: [9, 12], features: ['Unlimited documents', 'Role-based access by department', 'Connect email and internal systems', 'Usage and gap reports'] },
    ],
  },
]

export const tierMeta = [
  { name: 'Launch', blurb: 'Get a focused first version live, fast.' },
  { name: 'Growth', blurb: 'The full product most teams need.', popular: true },
  { name: 'Scale', blurb: 'For bigger teams and more connections.' },
]

// Care billed yearly is charged for 10 months: two months free.
export const YEARLY_MONTHS_CHARGED = 10

export const addOns = [
  { id: 'language', label: 'Second language', detail: 'For example Chinese and English', price: 390 },
  { id: 'mobile', label: 'iPhone and Android app', detail: 'Your web app, packaged for the app stores', price: 1200 },
  { id: 'design', label: 'Logo and brand kit', detail: 'Logo, colours and fonts for the product', price: 450 },
]
export const INTEGRATION_PRICE = 450
export const MAX_INTEGRATIONS = 5
export const RUSH_RATE = 0.2

export const faqs = [
  { q: 'How do payments work?', a: 'We agree a fixed price in writing before any work starts. You pay 50% to begin and 50% when the product is ready to launch. Larger projects can be split into monthly milestones.' },
  { q: 'What does the monthly care plan cover?', a: 'Hosting, security updates, backups, bug fixes and small changes each month. It is optional. You own the code either way and you can cancel with 30 days’ notice.' },
  { q: 'Why are your prices lower than many agencies?', a: 'We are a small team without layers of account managers. We also reuse proven building blocks from products we have already made. You pay for the work, not the overheads.' },
  { q: 'What if I need something that isn’t listed?', a: 'Most projects are a little different. Use the estimate as a starting point, email it to us. We’ll then discuss what you need in a meeting and confirm a fixed price.' },
]
