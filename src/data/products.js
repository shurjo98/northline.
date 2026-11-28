export const products = [
  {
    slug: 'commerce',
    eyebrow: '01 / Commerce operations',
    title: 'Headless Commerce',
    tagline: 'One post. Every channel. One clear view of sales.',
    description:
      'A flexible commerce engine that connects your storefront, social channels, orders and performance in one operating view.',
    sectionDescription:
      'Create a product post once and distribute it across connected business accounts. Track the sales, orders and channel performance that follow from one dashboard.',
    demoLabel: 'Commerce operations, connected',
    problem:
      'Growing businesses sell across a storefront and multiple social channels, but content, customer orders and performance often live in separate tools. Teams repeat work and struggle to see which channels are actually driving sales.',
    built:
      'A headless commerce workspace with a shared product catalogue, one-to-many social publishing, connected channel status, order management and a sales dashboard. This demo simulates publishing to Instagram, Facebook, TikTok and LinkedIn alongside store analytics.',
    result:
      'One workflow to publish everywhere, one place to follow every order and a clearer view of revenue by channel. The storefront and commerce services can connect to the business systems a team already uses.',
    stack: ['React', 'Tailwind CSS', 'Headless commerce API-ready', 'Social channel integrations', 'Sales analytics'],
  },
  {
    slug: 'after-sales',
    eyebrow: '02 / Customer operations',
    title: 'AI After-Sales Support',
    tagline: 'Support that never sleeps.',
    description:
      'Every sold product can become a supported product, with its sale, serial number, warranty and service history connected to the customer app.',
    sectionDescription:
      'A machine sale registers the customer and product. The customer then uses a dedicated support app for routine maintenance, basic troubleshooting and a clear route to a human technician.',
    demoLabel: 'Sale to service, connected',
    problem:
      'After a product is sold, customers often have to search for manuals, repeat their serial number and wait for a technician to answer routine questions. Service teams have limited visibility into the original sale and warranty.',
    built:
      'A customer support app connected to a product record created at sale. The interface brings together the invoice, serial number, warranty status, maintenance schedule, service history and a product-aware troubleshooting assistant. This demo uses a fictional JACK A4B-C sale and fixed answers from a sample product guide.',
    result:
      'Customers can handle common care and troubleshooting steps themselves, while service requests arrive with the product and purchase context already attached. Technicians can focus on work that needs hands-on attention.',
    stack: ['React', 'Product and warranty records', 'AI knowledge retrieval-ready', 'Service ticket workflow', 'Human escalation'],
  },
  {
    slug: 'documents',
    eyebrow: '03 / Company intelligence',
    title: 'AI Document Assistant',
    tagline: 'Everything the company knows. Easy to find.',
    description:
      'Make company files searchable across teams, customers, sales, products and service — with answers that point back to their sources.',
    sectionDescription:
      'Index the files your business already owns, then let a new team member find the right process or let a sales colleague retrieve a previous order, product serial and warranty in seconds.',
    demoLabel: 'Company knowledge, connected',
    problem:
      'Important knowledge is spread across shared drives, manuals, invoices, emails and service records. New employees depend on colleagues for basic context, while older sales and warranty details become difficult to retrieve.',
    built:
      'A company knowledge workspace that indexes documents from connected folders and makes them searchable by natural-language questions. Answers link to source files, so teams can trace a previous sale, identify the buyer and serial number, check warranty coverage or find an internal process. The demo uses fictional company records and prepared answers.',
    result:
      'Faster onboarding, less repeated searching and better continuity across sales and after-sales. Company knowledge becomes easier to find without losing the original source or context.',
    stack: ['React', 'Document ingestion-ready', 'Search and retrieval', 'Source references', 'Role-aware access-ready'],
  },
]

export const findProduct = (slug) => products.find((item) => item.slug === slug)
