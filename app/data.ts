export const reportData = {
  metrics: [
    { label: "Questions You Don't Show Up For", value: 5, trend: "-2.5%", status: "negative" },
    { label: "Safe Pages to Create", value: 3, trend: "+12%", status: "positive" },
    { label: "Blocked Topics", value: 3, trend: "+0%", status: "neutral" },
    { label: "Expected AI Surfaces", value: 3, trend: "+5%", status: "positive" },
  ],
  questions: [
    { title: "What are the best practices for sustainable gardening?", category: "Home & Garden", volume: "12,500", competitors: 42, yourPages: 0 },
    { title: "How to start a small business in 2024?", category: "Business", volume: "18,900", competitors: 38, yourPages: 0 },
    { title: "What are the symptoms of seasonal depression?", category: "Health", volume: "6,700", competitors: 25, yourPages: 0 },
    { title: "How to invest in index funds for beginners?", category: "Finance", volume: "15,000", competitors: 35, yourPages: 0 },
    { title: "Best vegetarian recipes for weight loss", category: "Health & Nutrition", volume: "11,200", competitors: 31, yourPages: 0 },
  ],
  safePages: [
    { title: "Organic Gardening Methods", path: "/blog/guide-to-organic-gardening", difficulty: "Medium", authority: "High", priority: "High" },
    { title: "Small Business Legal Requirements", path: "/resources/small-business-checklist", difficulty: "High", authority: "High", priority: "Medium" },
    { title: "Nutrition and Wellness", path: "/guides/healthy-eating-habits", difficulty: "Low", authority: "Medium", priority: "Low" },
  ],
  blockedTopics: [
    { title: "Medical treatment recommendations", reason: "Requires medical expertise and licensing", alternative: "Focus on general wellness and lifestyle tips" },
    { title: "Specific investment advice", reason: "Regulatory compliance requirements", alternative: "General financial literacy content" },
    { title: "Legal document templates", reason: "Jurisdiction-specific requirements", alternative: "General legal process explanations" },
  ],
  surfaces: [
    { title: "Featured Snippets", count: 12, desc: "Direct answers to common questions", req: "Clear, concise answers in structured format" },
    { title: "People Also Ask", count: 29, desc: "Comprehensive topic coverage", req: "Detailed content addressing related questions" },
    { title: "Knowledge Panels", count: 12, desc: "Authority and verification signals", req: "Structured data and expert citations" },
  ],
};