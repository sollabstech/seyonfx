export const categories = [
  { key: "all", label: "All Posts", icon: null },
  { key: "Market Analysis", label: "Market Analysis", icon: "/images/pill-market.png" },
  { key: "Trading Tips", label: "Trading Tips", icon: "/images/pill-trading.png" },
  { key: "Investment", label: "Investment", icon: "/images/pill-investment.png" },
  { key: "Mutual Funds", label: "Mutual Funds", icon: "/images/pill-mutual.png" },
  { key: "Learning", label: "Learning", icon: "/images/pill-learning.png" },
] as const;

export type Category = Exclude<(typeof categories)[number]["key"], "all">;

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
};

// Newest first. Add posts here — the listing, filters, search and pagination update automatically.
export const posts: Post[] = [
  {
    slug: "nifty-bank-nifty-weekly-outlook",
    title: "Nifty & Bank Nifty: Weekly Market Outlook",
    excerpt: "Key levels, market trends and what to expect in the coming week.",
    category: "Market Analysis",
    date: "Oct 18, 2026",
    readTime: "5 min read",
    image: "/images/blog-1.jpg",
    tags: ["Nifty", "StockMarket", "Trading"],
  },
  {
    slug: "build-long-term-investment-plan",
    title: "How to Build a Long-Term Investment Plan",
    excerpt: "A simple and effective roadmap to create wealth over time.",
    category: "Investment",
    date: "Oct 15, 2026",
    readTime: "6 min read",
    image: "/images/blog-2.jpg",
    tags: ["Investment", "SIP"],
  },
  {
    slug: "common-trading-mistakes",
    title: "5 Common Trading Mistakes and How to Avoid Them",
    excerpt: "Learn the key mistakes new traders make and practical ways to stay profitable.",
    category: "Trading Tips",
    date: "Oct 12, 2026",
    readTime: "4 min read",
    image: "/images/blog-3.jpg",
    tags: ["Trading", "StockMarket"],
  },
  {
    slug: "sip-vs-lump-sum",
    title: "SIP vs Lump Sum: Which Investment Strategy is Better?",
    excerpt: "A detailed comparison to help you choose the right approach.",
    category: "Mutual Funds",
    date: "Oct 10, 2026",
    readTime: "5 min read",
    image: "/images/blog-4.jpg",
    tags: ["SIP", "MutualFunds", "Investment"],
  },
  {
    slug: "how-to-read-stock-charts",
    title: "How to Read Stock Charts: A Beginner’s Guide",
    excerpt: "Understand candlesticks, trends and key chart patterns in a simple way.",
    category: "Trading Tips",
    date: "Oct 08, 2026",
    readTime: "7 min read",
    image: "/images/blog-5.jpg",
    tags: ["Trading", "StockMarket"],
  },
  {
    slug: "top-sectors-to-watch-2026",
    title: "Top Sectors to Watch in 2026",
    excerpt: "Key sectors with strong growth potential and investment opportunities.",
    category: "Investment",
    date: "Oct 05, 2026",
    readTime: "5 min read",
    image: "/images/blog-6.jpg",
    tags: ["Investment", "StockMarket", "Nifty"],
  },
  {
    slug: "how-to-start-trading",
    title: "How to Start Trading in the Stock Market",
    excerpt: "Open your account, pick a strategy and place your first trade with confidence.",
    category: "Learning",
    date: "Oct 02, 2026",
    readTime: "6 min read",
    image: "/images/popular-1.jpg",
    tags: ["Trading", "StockMarket"],
  },
  {
    slug: "best-investment-options-for-beginners",
    title: "Best Investment Options for Beginners",
    excerpt: "From mutual funds to blue-chip stocks – where first-time investors can begin.",
    category: "Investment",
    date: "Sep 28, 2026",
    readTime: "5 min read",
    image: "/images/popular-2.jpg",
    tags: ["Investment", "MutualFunds", "SIP"],
  },
  {
    slug: "risk-management-in-trading",
    title: "Understanding Risk Management in Trading",
    excerpt: "Position sizing, stop-losses and the habits that protect your capital.",
    category: "Learning",
    date: "Sep 24, 2026",
    readTime: "7 min read",
    image: "/images/popular-3.jpg",
    tags: ["Trading"],
  },
];

export const popularSlugs = ["how-to-start-trading", "best-investment-options-for-beginners", "risk-management-in-trading"];

export const popularTags = ["Nifty", "Trading", "Investment", "MutualFunds", "StockMarket", "SIP"];
