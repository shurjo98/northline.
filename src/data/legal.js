// Plain-English legal pages. Not legal advice: have them reviewed before relying on them.
// Body items: a string is a paragraph, { list: [...] } is a bullet list, { contact: true } prints the contact details.
// House style: no em dashes and no comma before "and".

export const LEGAL_UPDATED = '23 December 2026'

export const privacyPolicy = {
  slug: 'privacy',
  eyebrow: 'LEGAL / PRIVACY',
  title: 'Privacy policy',
  lead: 'What we collect when you visit this site or contact us. Why we collect it and what you can ask us to do with it.',
  sections: [
    {
      id: 'who-we-are',
      title: 'Who we are',
      body: [
        'This website is run by {legalName} ("we" or "us"), a software studio based in Beijing, China. We are responsible for the personal information described in this policy.',
        'This policy follows the Personal Information Protection Law of the People’s Republic of China. Where we handle information about people in the European Union or the United Kingdom we also follow their data protection rules.',
      ],
    },
    {
      id: 'what-we-collect',
      title: 'What we collect',
      body: [
        'This site has no sign-up, no contact form and no payment page. We only receive personal information in these ways:',
        { list: [
          'When you email or message us on WhatsApp: your name, email address, phone number, company name and anything you choose to tell us about your project.',
          'When you email us an estimate from our pricing section: the options you picked and the estimated price. The estimate is built in your browser and is only sent to us if you choose to send it.',
          'When you visit the site: our hosting provider automatically records technical details such as your IP address, browser type, the pages you open and the time of your visit. These are standard server logs.',
          'When you browse the site: Google tools measure how visitors use it. See the next paragraph.',
        ] },
        'We use Google Analytics and Google Tag Manager, Google tools that show us how visitors use the site, such as which pages are opened and how people found us. These tools may set cookies. They collect your IP address, device type, browser details and the pages you visit. These tools only load if you click “Accept” in our cookie banner. You can change your choice at any time with the “Cookies” link at the bottom of every page. You can also block or delete cookies in your browser settings. You can also install the Google Analytics opt-out browser add-on.',
        'Our fonts are stored on our own server, so loading a page does not send your details to a font provider.',
        'Please do not send us sensitive personal information such as ID numbers, bank details, health information or details about children.',
      ],
    },
    {
      id: 'how-we-use-it',
      title: 'How we use it',
      body: [
        'We use your information only to:',
        { list: [
          'reply to your message and arrange a meeting',
          'prepare a quote or proposal for your project',
          'carry out and manage a contract with you',
          'keep the website secure and working',
          'understand how visitors use the site so we can improve it',
          'meet our legal, tax and accounting duties',
        ] },
        'We use it because you asked us to contact you, because it is needed to enter into or carry out a contract with you or because the law requires it. We do not sell your information and we do not use it to make automated decisions about you.',
      ],
    },
    {
      id: 'sharing',
      title: 'Who we share it with',
      body: [
        'We share information only with the service providers that help us run our business. They may only use it to provide their service to us:',
        { list: [
          'Vercel Inc., which hosts this website',
          'Google LLC, which provides the tools that measure how the site is used',
          'our email service provider, which stores the emails you send us',
          'WhatsApp (Meta Platforms), when you message us there. WhatsApp handles your messages under its own privacy policy.',
        ] },
        'We may also share information when the law requires it, for example with a court or a government authority.',
      ],
    },
    {
      id: 'international',
      title: 'International transfers',
      body: [
        'Some of these providers store information on servers outside mainland China, including in the United States. When you contact us by email or WhatsApp, your information is handled by these services in other countries.',
        'We only use providers that protect information to a standard we consider appropriate. If you would rather your information stay in mainland China, tell us and we will agree another way to communicate.',
      ],
    },
    {
      id: 'retention',
      title: 'How long we keep it',
      body: [
        { list: [
          'Messages about a project that does not go ahead: up to 2 years, then deleted.',
          'Records for clients we work with: for as long as the contract lasts, then for as long as tax and accounting laws require.',
          'Server logs: kept by our hosting provider for a short period, usually no more than 30 days.',
          'Website usage data: kept by Google for up to 14 months, then deleted automatically.',
        ] },
      ],
    },
    {
      id: 'security',
      title: 'How we protect it',
      body: [
        'We keep your information in secure, password-protected accounts that only our team can open. The site is served over an encrypted (HTTPS) connection. No system is perfectly secure. If a breach affects your information we will tell you and the relevant authority as the law requires.',
      ],
    },
    {
      id: 'your-rights',
      title: 'Your rights',
      body: [
        'You can ask us to:',
        { list: [
          'tell you what information we hold about you and give you a copy',
          'correct information that is wrong or incomplete',
          'delete your information',
          'stop or limit how we use it',
          'withdraw your consent at any time',
          'explain how we handle your information',
        ] },
        'Email us to make a request. We will reply within 15 working days. You can also complain to the data protection authority where you live. In China this is the Cyberspace Administration of China.',
      ],
    },
    {
      id: 'children',
      title: 'Children',
      body: [
        'Our services are for businesses. We do not knowingly collect information from anyone under 14. If you think a child has contacted us, let us know and we will delete their information.',
      ],
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      body: [
        'We may update this policy from time to time. The date at the top shows when it last changed. If we make an important change we will say so on this page.',
      ],
    },
    {
      id: 'contact',
      title: 'Contact us',
      body: ['Questions about this policy or your information? Get in touch:', { contact: true }],
    },
  ],
}

export const termsOfUse = {
  slug: 'terms',
  eyebrow: 'LEGAL / TERMS',
  title: 'Terms of use',
  lead: 'The rules for using this website. They are short and written in plain English.',
  sections: [
    {
      id: 'about',
      title: 'About these terms',
      body: [
        'This website is run by {legalName} ("we" or "us"). By using the site you agree to these terms. If you do not agree, please do not use the site.',
        'These terms cover the website only. Any project we build for you is covered by a separate written agreement.',
      ],
    },
    {
      id: 'prices',
      title: 'Prices and estimates',
      body: [
        'The prices on this site and the totals from our estimate builder are guides for typical projects. They are not an offer or a binding quote.',
        { list: [
          'Your final price, scope and timeline are set out in a written agreement that we both sign before work starts.',
          'Prices in Chinese yuan (CNY) are approximate conversions from US dollars. The agreement states the currency you will pay in.',
          'Hosting, app store, AI usage and other third-party fees are extra unless the agreement says otherwise.',
          'We may change our prices at any time. Changes do not affect an agreement already signed.',
        ] },
      ],
    },
    {
      id: 'demos',
      title: 'Product demos',
      body: [
        'The interactive demos on this site are simulations that run in your browser. They use sample data. The companies, people, products and records in them are made up. No real AI service, payment or customer system is connected and nothing you type into a demo is sent to us.',
      ],
    },
    {
      id: 'ip',
      title: 'Our content',
      body: [
        'The text, design, code, demos and graphics on this site belong to us or the people who license them to us. You may view and share pages for your own reference. You may not copy, resell or reuse our content or demos without our written permission.',
        'Who owns the software we build for a client is set out in that client’s agreement.',
      ],
    },
    {
      id: 'use',
      title: 'Using the site',
      body: [
        'Please do not:',
        { list: [
          'try to break into, overload or disrupt the site',
          'copy the site with automated tools in a way that harms it',
          'use the site for anything unlawful or misleading',
          'pretend to be us or suggest that we endorse you',
        ] },
      ],
    },
    {
      id: 'links',
      title: 'Links to other services',
      body: [
        'The site links to services we do not control, such as WhatsApp and email. Their own terms and privacy policies apply when you use them.',
      ],
    },
    {
      id: 'liability',
      title: 'Our responsibility',
      body: [
        'We work to keep the site accurate and available but we provide it "as is". We do not promise it will always be error-free or online.',
        'As far as the law allows we are not responsible for any loss caused by relying on the site’s content, demos or estimates. Nothing in these terms limits any responsibility that cannot be limited by law.',
      ],
    },
    {
      id: 'law',
      title: 'Governing law',
      body: [
        'These terms are governed by the laws of the People’s Republic of China. Any dispute will first be discussed in good faith. If it cannot be settled it will go to a court with jurisdiction in Beijing.',
      ],
    },
    {
      id: 'changes',
      title: 'Changes to these terms',
      body: [
        'We may update these terms from time to time. The date at the top shows when they last changed. Continuing to use the site after a change means you accept the new terms.',
      ],
    },
    {
      id: 'contact',
      title: 'Contact us',
      body: ['Questions about these terms? Get in touch:', { contact: true }],
    },
  ],
}

export const legalPages = { privacy: privacyPolicy, terms: termsOfUse }
