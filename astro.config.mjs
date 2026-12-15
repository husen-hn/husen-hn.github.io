import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { agentmarkup } from "@agentmarkup/astro";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const SITE_URL = (process.env.SITE_URL ?? "https://apos.ir").replace(/\/$/, "");
// Set BASE_PATH when deploying to a GitHub Pages project site (e.g. "/husen").
// Leave it unset (or "/") for a user site or a custom domain at the root.
const BASE_PATH = (process.env.BASE_PATH ?? "/").replace(/\/$/, "") || "/";
const SITE_BASE = `${SITE_URL}${BASE_PATH === "/" ? "" : BASE_PATH}`;

// @agentmarkup/astro injects a hard-coded href="/llms.txt" discovery link.
// Rewrite it after the integration runs so project-site deployments stay base-aware.
function baseAwareDiscoveryLink() {
  return {
    name: "base-aware-discovery-link",
    hooks: {
      "astro:build:done": async ({ dir }) => {
        if (BASE_PATH === "/") return;
        const outDir = fileURLToPath(dir);

        async function walk(directory) {
          for (const entry of await readdir(directory, { withFileTypes: true })) {
            const file = join(directory, entry.name);
            if (entry.isDirectory()) {
              await walk(file);
            } else if (entry.name.endsWith(".html")) {
              const html = await readFile(file, "utf8");
              const next = html.replaceAll(
                'href="/llms.txt"',
                `href="${BASE_PATH}/llms.txt"`,
              );
              if (next !== html) await writeFile(file, next, "utf8");
            }
          }
        }

        await walk(outDir);
      },
    },
  };
}

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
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
      site: SITE_BASE,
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
            title: "Blog (English)",
            entries: [
              { url: "/en/blog/abstract-classes-vs-interfaces-in-dart-astro/", title: "Abstract Classes vs Interfaces in Dart", description: "Implicit interfaces, abstract classes, class modifiers, and extends vs implements." },
            ],
          },
          {
            title: "Blog (Persian)",
            entries: [
              { url: "/fa/blog/dart-process-class/", title: "کار با کلاس Process در Dart", description: "اجرای دستورات سیستم و تعامل با فرآیندهای خارجی در Dart." },
              { url: "/fa/blog/javascript-bind-method/", title: "آشنایی با متد bind() در جاوااسکریپت", description: "نحوه کار متد bind و کنترل this در جاوااسکریپت." },
              { url: "/fa/blog/javascript-functional-programming/", title: "آشنایی با برنامه‌نویسی تابعی در جاوااسکریپت", description: "مفاهیم و الگوهای برنامه‌نویسی تابعی در جاوااسکریپت." },
              { url: "/fa/blog/javascript-prototype/", title: "درک Prototype در جاوا اسکریپت", description: "زنجیره Prototype و تفاوت آن با وراثت کلاسی." },
            ],
          },
        ],
      },
      aiCrawlers: {
        GPTBot: "allow",
        "ChatGPT-User": "allow",
        "OAI-SearchBot": "allow",
        ClaudeBot: "allow",
        "anthropic-ai": "allow",
        PerplexityBot: "allow",
        "Google-Extended": "allow",
        CCBot: "allow",
        "Applebot-Extended": "allow",
        "Cohere-AIbot": "allow",
      },
      agentCard: {
        name: "Hossein Hassannejad — Portfolio AI Agent",
        description: "AI-accessible agent card for Hossein Hassannejad's portfolio. Provides service discovery for Flutter & backend engineering, AI agents & RAG, POS systems, and booking capabilities.",
        url: SITE_BASE,
        version: "1.0.0",
        capabilities: {
          streaming: false,
          pushNotifications: false,
          stateTransitionHistory: false,
        },
        supportedInterfaces: [
          {
            url: `${SITE_BASE}/.well-known/agent-card.json`,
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
        url: SITE_BASE,
        logo: `${SITE_BASE}/og-default.png`,
        sameAs: [
          "https://github.com/husen-hn",
          "https://www.linkedin.com/in/hossein-hassannejad",
        ],
      },
      contentSignal: {
        enabled: true,
      },
    }),
    baseAwareDiscoveryLink(),
  ],
  markdown: {
    shikiConfig: {
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
      defaultColor: false,
      wrap: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
