// Central place for site-wide content. Edit links, contact details and copy here.

export const site = {
  name: "SEYON Investing",
  tagline: "Invest • Trade • Grow",
  // Point these at your trading platform's login / sign-up pages when ready.
  loginUrl: "/contact",
  signupUrl: "/contact",
  contact: {
    addressLines: ["132/6, Amar Jothi Nagar, Mettupalayam Road,", "Thudiyalur, Coimbatore, Tamil Nadu – 641034, India"],
    phone: "+91 76959 42238",
    email: "seyonak132@gmail.com",
    // WhatsApp chat number in international format, digits only (91 = India).
    whatsapp: "917695942238",
    hours: ["Mon – Sat : 9:00 AM – 6:00 PM", "(Sunday Holiday)"],
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=132%2F6+Amar+Jothi+Nagar+Mettupalayam+Road+Thudiyalur+Coimbatore+Tamil+Nadu+641034",
  },
  social: {
    youtube: "https://www.youtube.com/",
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    linkedin: "https://www.linkedin.com/",
    x: "https://x.com/",
  },
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export type Service = {
  id: string;
  title: string;
  /** Two-line title used on the compact home cards */
  shortTitle: [string, string];
  short: string;
  long: string;
  icon: string; // compact (home) icon
  art: string; // large (services page) illustration
};

export const services: Service[] = [
  {
    id: "equity-trading",
    title: "Equity Trading",
    shortTitle: ["Equity", "Trading"],
    short: "Trade in stocks with expert insights",
    long: "Trade in stocks with expert insights, analysis and real-time market updates.",
    icon: "/images/svc-equity.png",
    art: "/images/big-equity.png",
  },
  {
    id: "commodity-trading",
    title: "Commodity Trading",
    shortTitle: ["Commodity", "Trading"],
    short: "Invest in Gold, Silver and other commodities",
    long: "Invest in Gold, Silver, Crude Oil and other commodities with market guidance.",
    icon: "/images/svc-commodity.png",
    art: "/images/big-commodity.png",
  },
  {
    id: "derivatives-trading",
    title: "Derivatives Trading",
    shortTitle: ["Derivatives", "Trading"],
    short: "Trade in Futures & Options (F&O)",
    long: "Trade in Futures & Options (F&O) with advanced strategies and risk management.",
    icon: "/images/svc-derivatives.png",
    art: "/images/big-derivatives.png",
  },
  {
    id: "mutual-funds",
    title: "Mutual Funds",
    shortTitle: ["Mutual", "Funds"],
    short: "Build long-term wealth with SIPs",
    long: "Build long-term wealth with expert-recommended mutual fund plans.",
    icon: "/images/svc-mutual.png",
    art: "/images/big-mutual.png",
  },
  {
    id: "portfolio-management",
    title: "Portfolio Management",
    shortTitle: ["Portfolio", "Management"],
    short: "Personalized investment plans",
    long: "Personalized investment plans to grow, balance and protect your wealth.",
    icon: "/images/svc-portfolio.png",
    art: "/images/big-portfolio.png",
  },
  {
    id: "trading-education",
    title: "Trading Education",
    shortTitle: ["Trading", "Education"],
    short: "Learn, analyze and trade confidently",
    long: "Learn, analyze and trade confidently with our expert-led courses and workshops.",
    icon: "/images/svc-education.png",
    art: "/images/big-education.png",
  },
  {
    id: "algo-trading",
    title: "Algo Trading",
    shortTitle: ["Algo", "Trading"],
    short: "Automated, rule-based strategies",
    long: "Automated trading with smart, rule-based strategies.",
    icon: "/images/svc-algo.png",
    art: "/images/svc-algo.png",
  },
  {
    id: "forex-trading",
    title: "Forex Trading",
    shortTitle: ["Forex", "Trading"],
    short: "Trade global currencies in real time",
    long: "Trade global currencies with real-time market opportunities.",
    icon: "/images/svc-forex.png",
    art: "/images/svc-forex.png",
  },
];

export const footerServices = [
  { label: "Equity Trading", id: "equity-trading" },
  { label: "Commodity Trading", id: "commodity-trading" },
  { label: "Derivatives (F&O)", id: "derivatives-trading" },
  { label: "Mutual Funds", id: "mutual-funds" },
  { label: "Portfolio Management", id: "portfolio-management" },
  { label: "Trading Education", id: "trading-education" },
  { label: "Algo Trading", id: "algo-trading" },
  { label: "Forex Trading", id: "forex-trading" },
];
