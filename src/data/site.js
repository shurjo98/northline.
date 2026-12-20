// Leave a link empty ('') until the profile exists. Empty links are hidden across the site.
export const site = {
  name: 'Northline Studio',
  email: 'support@fastandmodern.com',
  upwork: '',
  fiverr: '',
  linkedin: '',
}

export const profileLinks = [
  { label: 'Upwork', url: site.upwork },
  { label: 'Fiverr', url: site.fiverr },
  { label: 'LinkedIn', url: site.linkedin },
].filter((link) => link.url)
