import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { agentmarkup } from "@agentmarkup/astro";

const SITE_URL = "https://apos.ir";

export default defineConfig({
  site: SITE_URL,
  trailingSlash: "always",
  i18n: {
    defaultLocale: "en",
    locales: ["en", "fa"],
    routing: { prefixDefaultLocale: true },
  },
  integrations: [
    mdx(), // ← THIS was missing
    sitemap({
      i18n: {
        defaultLocale: "en",
        locales: {
          en: "en-US",
          fa: "fa-IR",
        },
      },
    }),
    agentmarkup({
      name: "Hossein Hassannejad — Portfolio",
      description: "Flutter & Backend Engineer portfolio with AI agents & RAG services, POS systems, and open-source packages.",
      site: SITE_URL,
      llmsTxt: {
        sections: [
          {
            title: "Core Pages",
            entries: [
              { url: "/en/", title: "Home (EN)", description: "Portfolio overview and selected work." },
              { url: "/fa/", title: "Home (FA)", description: "Persian portfolio overview." },
              { url: "/en/how-i-help/", title: "How I Help (EN)", description: "Services and engagement models." },
              { url: "/fa/how-i-help/", title: "How I Help (FA)", description: "خدمات و مدل‌های همکاری." },
              { url: "/en/resume/", title: "Resume (EN)", description: "Interactive CV." },
              { url: "/fa/resume/", title: "Resume (FA)", description: "رزومه." },
              { url: "/en/contact/", title: "Contact (EN)", description: "Direct inquiry and channels." },
              { url: "/fa/contact/", title: "Contact (FA)", description: "ارتباط مستقیم." },
              { url: "/en/book-call/", title: "Book a Call (EN)", description: "20-minute discovery call booking." },
              { url: "/fa/book-call/", title: "Book a Call (FA)", description: "رزرو جلسه ۲۰ دقیقه‌ای." },
            ],
          },
          {
            title: "Open Source & AI",
            entries: [
              { url: "/en/blog/nyx-converter/", title: "Nyx Converter Package (EN)", description: "Published Flutter package for audio/video format, codec, and media transformation." },
              { url: "/fa/blog/nyx-converter/", title: "Nyx Converter Package (FA)", description: "پکیج منتشرشده فلاتر برای تبدیل فرمت و کدک‌های صوتی و تصویری." },
            ],
          },
          {
            title: "Blog (English)",
            entries: [
              { url: "/en/blog/offline-first-pos/", title: "Offline-First POS Architecture", description: "Why local queueing keeps checkouts running." },
              { url: "/en/blog/flutter-django/", title: "Flutter & Django at Scale", description: "Typed API contracts for mobile + backend." },
            ],
          },
          {
            title: "Blog (Persian)",
            entries: [
              { url: "/fa/blog/offline-first-pos/", title: "Offline-First POS (FA)", description: "معماری آفلاین‌فرست برای فروشگاه‌ها." },
              { url: "/fa/blog/flutter-mvp/", title: "Flutter MVP (FA)", description: "چرا استارتاپ‌ها باید با فلاتر شروع کنند." },
            ],
          },
        ],
      },
      aiCrawlers: {
        allow: [
          "GPTBot",
          "ChatGPT-User",
          "OAI-SearchBot",
          "ClaudeBot",
          "anthropic-ai",
          "PerplexityBot",
          "Google-Extended",
          "CCBot",
          "Applebot-Extended",
          "Cohere-AIbot",
        ],
      },
      agentCard: {
        name: "Hossein Hassannejad — Portfolio AI Agent",
        description: "AI-accessible agent card for Hossein Hassannejad's portfolio. Provides service discovery for Flutter & backend engineering, AI agents & RAG, POS systems, and booking capabilities.",
        url: SITE_URL,
        version: "1.0.0",
        capabilities: {
          streaming: false,
          pushNotifications: false,
          stateTransitionHistory: false,
        },
        supportedInterfaces: [
          {
            url: `${SITE_URL}/.well-known/agent-card.json`,
            protocolBinding: "JSONRPC-2.0",
            protocolVersion: "2025-03-26",
          },
        ],
        security: [
          { none: [] },
        ],
        skills: [
          {
            id: "flutter-mobile-web-mvp",
            name: "Flutter Mobile & Web MVP",
            description: "Build and ship iOS, Android, and Web MVPs from a single Flutter codebase.",
            tags: ["flutter", "dart", "mobile", "web", "mvp"],
          },
          {
            id: "pos-kiosk-django",
            name: "POS, Kiosks & Django APIs",
            description: "Connect payment terminals and interactive kiosks to secure Python & Django backends.",
            tags: ["pos", "kiosk", "django", "python", "hardware"],
          },
          {
            id: "ai-agents-rag",
            name: "AI Agents & RAG",
            description: "Autonomous LangGraph agents, RAG pipelines, and prompt engineering.",
            tags: ["ai", "agents", "langgraph", "rag", "prompt-engineering"],
          },
          {
            id: "legacy-rescue",
            name: "Legacy Modernization & Rescue",
            description: "Fix sluggish UI, crashes, and messy legacy code.",
            tags: ["refactoring", "performance", "clean-architecture"],
          },
          {
            id: "discovery-call",
            name: "Discovery Call Booking",
            description: "Book a 20-minute discovery call to discuss your project.",
            tags: ["consulting", "booking", "discovery"],
          },
        ],
      },
      organization: {
        name: "Hossein Hassannejad",
        description: "Flutter & Backend Engineer building production mobile, web, and POS-integrated applications.",
        url: SITE_URL,
        logo: `${SITE_URL}/og-default.png`,
        sameAs: [
          "https://github.com/husen-hn",
          "https://www.linkedin.com/in/hossein-hassannejad",
        ],
      },
      contentSignal: {
        enabled: true,
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
