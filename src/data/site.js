// Leave a link empty ('') until the profile exists. Empty links are hidden across the site.
export const site = {
  name: "Northline Studio",
  // The registered company name, used in the privacy policy and terms. Replace with the name on your business licence.
  legalName: "Northline Studio",
  email: "support@fastandmodern.com",
  // WhatsApp number. wa.me opens a chat in the app or on WhatsApp Web.
  whatsapp: "+86 132 5050 1245",
  whatsappHref: "https://wa.me/8613250501245",
  // US sales line (phone calls).
  salesPhone: "+1 (929) 578-3968",
  salesPhoneHref: "tel:+19295783968",
  // 北京市海淀区中关村大街18号B座9层906-B28, 中国
  address: [
    "906-B28, 9th Floor, Building B",
    "No. 18 Zhongguancun Street, Haidian District",
    "Beijing, China",
  ],
  upwork: "",
  fiverr: "",
  linkedin: "",
};

export const profileLinks = [
  { label: "Upwork", url: site.upwork },
  { label: "Fiverr", url: site.fiverr },
  { label: "LinkedIn", url: site.linkedin },
].filter((link) => link.url);
