# 🧰 Open Source Stack

**[Browse the directory at stack.vendrato.com](https://stack.vendrato.com/)** · Search by task, filter by category and save tools in your browser. No GitHub account needed.

Find software you can host yourself for scheduling, team projects, business operations and more.

Daily discovery checks for projects with at least 1,000 GitHub stars, recent commits and self-hosting instructions. Stars reflect the date listed. Some older entries have since been archived or changed licenses. Check the current repository before choosing a tool.

---

## How to Use This List

**Building a new app?** Check if an open source alternative exists before building from scratch.
**Paying for SaaS?** Find a self-hosted replacement and cut your monthly costs.
**Learning?** Each project links to its repo with full documentation.

---

## Table of Contents

| Category | Projects |
|----------|----------|
| [Scheduling & Booking](#scheduling--booking) | Cal.diy, Rallly |
| [CRM & Sales](#crm--sales) | Twenty |
| [Project Management](#project-management) | Plane, Vikunja |
| [Communication](#communication) | Chatwoot, Fluxer, ntfy, Apache Answer, Neko |
| [Analytics & Monitoring](#analytics--monitoring) | Umami, OpenObserve, Web-Check, Kener, Uptrace, OpenStatus, Uptime Kuma, Beszel, changedetection.io, Healthchecks, Metabase |
| [Content & CMS](#content--cms) | Payload, Directus, Weblate |
| [E-Commerce](#e-commerce) | Medusa |
| [AI & Machine Learning](#ai--machine-learning) | Dify, Mem0, OpenViking, Onyx, Dexter, Airi, Langfuse, LibreChat, Open WebUI, Kronos, LiteLLM, LibreTranslate |
| [DevOps & Infrastructure](#devops--infrastructure) | Dokploy, Coolify, OpenCTI, Infisical, restic, Homepage, Semaphore UI, NetBox, BunkerWeb, MeshCentral, Technitium DNS Server |
| [Auth & Identity](#auth--identity) | ZITADEL, Hexclave, Password Pusher, Vaultwarden |
| [Forms & Surveys](#forms--surveys) | Formbricks, Fider |
| [Email & Marketing](#email--marketing) | Listmonk, Shlink, Plunk, Stalwart, Mautic |
| [Finance & Invoicing](#finance--invoicing) | IDURAR, Invoicerr, TaxHacker, ERPNext, OpenBB, Crater, Kimai, Actual Budget, Firefly III, Frappe HR |
| [Automation & Workflows](#automation--workflows) | n8n, Windmill, ToolJet, Activepieces, Appsmith |
| [Database & Storage](#database--storage) | NocoDB, PocketBase, MinIO, Databasus, Supavisor, Nextcloud, Syncthing, FileGator |
| [Developer Tools](#developer-tools) | GitNexus, Yaade, Refine, OpenWork, Gogs, Tabby, Chandra, Fastfetch, Archon |
| [Document Management](#document-management) | DocuSeal, Paperless-ngx, Gotenberg |
| [Productivity](#productivity) | AFFiNE, Super Productivity, SiYuan, linkding, Memos, BookStack, PairDrop, Karakeep, FreshRSS, LanguageTool, Docmost, Mealie, ryot |
| [Emergency & Preparedness](#emergency--preparedness) | Project N.O.M.A.D |
| [IT Asset Management](#it-asset-management) | Snipe-IT |
| [Design & Media](#design--media) | Postiz, Voicebox, Penpot, draw.io, Webstudio, PiGallery 2 |

---

## Scheduling & Booking

### Cal.diy
- **Repo:** [calcom/cal.diy](https://github.com/calcom/cal.diy)
- **Stars:** 40.5K ⭐
- **Stack:** TypeScript, Next.js, Prisma, PostgreSQL, tRPC, Tailwind CSS
- **License:** [MIT](https://github.com/calcom/cal.diy/blob/main/LICENSE)
- **What it does:** Self-hosted community edition of Cal.com for personal appointment scheduling.
- **Key features:**
  - Event types with custom durations, buffers, and limits
  - Team scheduling with round-robin and collective availability
  - Calendar integrations (Google, Outlook, Apple)
  - Payment collection (Stripe)
  - Webhook support and API
  - Embeddable widgets
  - Custom branding
- **Self-host:** Docker. The [project](https://github.com/calcom/cal.diy#readme) recommends personal, non-production use only.
- **Why it's useful:** Share a booking page for a personal calendar without exchanging emails to find a time.
- **Added:** 2026-03-14

### Rallly
- **Repo:** [lukevella/rallly](https://github.com/lukevella/rallly)
- **Stars:** 5,298 (checked 2026-10-11)
- **License:** AGPL-3.0-or-later
- **What it does:** Create date/time polls so participants can vote on availability and agree on a meeting time.
- **Self-host:** Docker image; official self-hosting guide. [Documentation](https://support.rallly.co/self-hosting).
- **Why it's useful:** Complements Cal.com appointment booking with group-availability polls for workshops and multi-party meetings.
- **Latest commit checked:** 2026-10-10
- **Source:** Repository README and GitHub repository/commit metadata; not runtime-tested. Rendered-site inspection unavailable because PinchTab was offline.
- **Added:** 2026-10-11



---

## CRM & Sales

### Twenty
- **Repo:** [twentyhq/twenty](https://github.com/twentyhq/twenty)
- **Stars:** 40.4K ⭐
- **Stack:** TypeScript, NestJS, React, PostgreSQL, Redis, BullMQ, Nx
- **License:** Other (Custom open-source license)
- **What it does:** Modern open-source alternative to Salesforce and HubSpot with full control over customer data and workflows.
- **Key features:**
  - Customizable objects and fields
  - Personalize layouts with filters, sort, group by, kanban and table views  
  - Custom roles and permissions management
  - Workflow automation with triggers and actions
  - Emails, calendar events, and file management
  - GraphQL API and extensible architecture
  - Modern UX inspired by Notion, Airtable, Linear
- **Self-host:** Docker, Kubernetes, or from source with PostgreSQL + Redis
- **Why it's useful:** Perfect Salesforce/HubSpot replacement for agencies needing full data control, customization, and modern UX without vendor lock-in.
- **Added:** 2026-03-14

---

## Project Management

### Plane
- **Repo:** [makeplane/plane](https://github.com/makeplane/plane)
- **Stars:** 46.5K ⭐
- **Stack:** TypeScript, Next.js, Django, PostgreSQL, Redis
- **License:** AGPLv3
- **What it does:** Modern open-source alternative to Jira, Linear, Monday, and ClickUp for issue tracking, sprints, and product roadmaps.
- **Key features:**
  - Issues and task management with rich text editor
  - Sprint cycles and roadmap planning
  - Multiple project views (List, Board, Calendar, Gantt)
  - Custom workflows and automation
  - Team collaboration and mentions
  - Time tracking and estimates
  - File attachments and integrations
- **Self-host:** Docker, Kubernetes, or cloud deployment options
- **Why it's useful:** Replace expensive project management SaaS for agency work. Great Jira alternative with modern UX for managing client projects, sprints, and roadmaps.
- **Added:** 2026-03-14

### Vikunja
- **Repo:** [go-vikunja/vikunja](https://github.com/go-vikunja/vikunja)
- **Stars:** 6,348 (checked 2026-12-13)
- **License:** AGPL-3.0-or-later for the server and web app, GPL-3.0-or-later for the desktop client
- **What it does:** Organize team tasks in lists, Kanban boards, tables and Gantt charts.
- **Self-host:** [Docker Compose with PostgreSQL](https://vikunja.io/docs/full-docker-example/). Persist the files directory to keep task attachments.
- **Why it's useful:** Plan a client launch on a timeline, then use the same tasks as a checklist on launch day.
- **Latest commit checked:** [2026-12-12](https://github.com/go-vikunja/vikunja/commit/67b981efa42438dffca27fb01fd4b68ea2a1ad1d)
- **Source:** [Project features](https://vikunja.io/)
- **Added:** 2026-12-13

---

## Communication

### Chatwoot
- **Repo:** [chatwoot/chatwoot](https://github.com/chatwoot/chatwoot)
- **Stars:** 27.9K ⭐
- **Stack:** Ruby on Rails, Vue.js, PostgreSQL, Redis, ActionCable
- **License:** Other (Custom open-source license)
- **What it does:** Open-source omnichannel customer support platform - comprehensive alternative to Intercom, Zendesk, and Salesforce Service Cloud.
- **Key features:**
  - Live chat widget for websites with real-time messaging
  - Multi-channel support (WhatsApp, Facebook, Twitter, Instagram, Email, SMS)
  - Team collaboration with internal notes and mentions
  - Automated workflows and chatbot integration
  - Detailed analytics and reporting dashboard
  - Mobile apps for iOS and Android
  - Custom attributes and conversation labeling
  - API access and webhook integrations
- **Self-host:** Docker, Docker Compose, or Kubernetes with PostgreSQL + Redis
- **Why it's useful:** Essential for agencies providing customer support services to clients. Eliminates expensive monthly fees for Intercom/Zendesk while offering enterprise-grade omnichannel support capabilities.
- **Added:** 2026-03-22

### Fluxer
- **Repo:** [fluxerapp/fluxer](https://github.com/fluxerapp/fluxer)
- **Stars:** 6.7K ⭐
- **Stack:** TypeScript, React, Node.js, Electron
- **License:** AGPL-3.0
- **What it does:** Free and open source instant messaging and VoIP platform built for friends, groups, and communities - alternative to Discord and Slack.
- **Key features:**
  - Real-time messaging and voice/video calls
  - Server and channel organization
  - Custom themes and plugins
  - Cross-platform desktop and mobile apps
  - File sharing and screen sharing
  - Bot support and API access
  - Self-hosted with full data control
- **Self-host:** Docker Compose or from source with Node.js backend
- **Why it's useful:** Perfect Discord/Slack replacement for agencies and teams wanting data sovereignty, custom branding, and no monthly fees. Ideal for client communication hubs.
- **Added:** 2026-03-18

### ntfy
- **Repo:** [binwiederhier/ntfy](https://github.com/binwiederhier/ntfy)
- **Stars:** 34,375 (checked 2026-09-23)
- **License:** Apache-2.0 (GitHub license metadata)
- **What it does:** HTTP-based pub-sub notifications from scripts to phones and desktops using PUT/POST.
- **Self-host:** Docker, standalone binary, or OS packages; run your own notification server.
- **Why it's useful:** Route automation and operational alerts without building a notification delivery service.
- **Latest commit checked:** 2026-08-27
- **Source:** Repository README and GitHub repository/commit metadata.
- **Added:** 2026-09-23


### Apache Answer
- **Repo:** [apache/answer](https://github.com/apache/answer)
- **Stars:** 15,692 (checked 2026-10-15)
- **License:** Apache-2.0
- **What it does:** Q&A platform for community forums, help centers and team knowledge sharing.
- **Self-host:** Docker with a persistent data volume; official README provides a quick-start command.
- **Why it's useful:** Adds community question-and-answer workflows alongside Chatwoot support conversations and BookStack documentation.
- **Latest commit checked:** 2026-09-22
- **Source:** Repository README and GitHub repository/commit metadata; not runtime-tested. Rendered-site inspection unavailable because PinchTab was offline.
- **Added:** 2026-10-15

### Neko
- **Repo:** [m1k1o/neko](https://github.com/m1k1o/neko)
- **Stars:** 22,802 (checked 2026-12-13)
- **License:** Apache-2.0
- **What it does:** Stream a shared browser over WebRTC and let participants take turns controlling it.
- **Self-host:** Run the [Docker Compose setup](https://neko.m1k1o.net/docs/v3/quick-start) on a host with the required WebRTC ports available.
- **Why it's useful:** Reproduce a reported bug with a client in the same browser session, then hand over control so they can demonstrate the exact steps.
- **Latest commit checked:** [2026-12-10](https://github.com/m1k1o/neko/commit/a6788900099ace2695fdf8371198ee2b590f29b1)
- **Source:** [Project README](https://github.com/m1k1o/neko#readme)
- **Added:** 2026-12-13

---

## Analytics & Monitoring

### Umami
- **Repo:** [umami-software/umami](https://github.com/umami-software/umami)
- **Stars:** 35.6K ⭐
- **Stack:** TypeScript, Next.js, PostgreSQL, Clickhouse
- **License:** MIT
- **What it does:** Privacy-focused web analytics platform that's a simple, fast alternative to Google Analytics without cookies.
- **Key features:**
  - GDPR, CCPA, and PECR compliant (no cookies)
  - Real-time website analytics and insights
  - Custom events and goal tracking
  - Multiple website management
  - Lightweight tracking script (< 2KB)
  - Beautiful, intuitive dashboard
  - Team sharing and permissions
- **Self-host:** Docker, Docker Compose, or from source with PostgreSQL/MySQL
- **Why it's useful:** Replace Google Analytics for client websites while maintaining privacy compliance and faster page loads. Perfect for agencies managing multiple sites.
- **Added:** 2026-03-14

### OpenObserve
- **Repo:** [openobserve/openobserve](https://github.com/openobserve/openobserve)
- **Stars:** 18.3K ⭐
- **Stack:** TypeScript, Rust, Vue.js, Docker
- **License:** AGPL-3.0
- **What it does:** Open-source observability platform for logs, metrics, traces, and frontend monitoring - cost-effective Datadog/Splunk alternative with 140x lower storage costs.
- **Key features:**
  - Unified logs, metrics, traces, and frontend monitoring
  - Advanced search and query capabilities (SQL + PromQL)
  - Real-time alerting with anomaly detection
  - Stream processing for logs-to-metrics conversion
  - Single binary deployment with no external dependencies
  - Built-in dashboards and visualization
  - Cost-effective storage with compression
- **Self-host:** Single Docker container or Kubernetes deployment
- **Why it's useful:** Perfect Datadog/New Relic replacement for agencies monitoring client applications. Massive cost savings on observability while maintaining enterprise features and performance.
- **Added:** 2026-03-21

### Web-Check
- **Repo:** [Lissy93/web-check](https://github.com/Lissy93/web-check)
- **Stars:** 32.3K ⭐
- **Stack:** TypeScript, Vue.js, Node.js, Docker
- **License:** MIT
- **What it does:** All-in-one OSINT tool for analysing any website - comprehensive security, performance, and infrastructure analysis.
- **Key features:**
  - SSL/TLS certificate analysis and validation
  - DNS records lookup and propagation testing
  - Port scanning and service detection
  - Technology stack identification
  - SEO and accessibility auditing
  - Performance metrics and load time analysis
  - Domain reputation and threat intelligence
  - Whois lookup and domain registration info
- **Self-host:** Docker, Docker Compose, or deploy to Vercel/Netlify
- **Why it's useful:** Essential for website audits, security assessments, and competitive analysis. Perfect for agencies doing technical due diligence and client website evaluations.
- **Added:** 2026-03-19

### Kener
- **Repo:** [rajnandan1/kener](https://github.com/rajnandan1/kener)
- **Stars:** 4.8K ⭐
- **Stack:** Svelte, SvelteKit, Node.js
- **License:** MIT
- **What it does:** Modern self-hosted status page system with beautiful UI - lightweight alternative to StatusPage and Uptime Kuma.
- **Key features:**
  - Beautiful, responsive status page design
  - Real-time monitoring with automated checks
  - Custom domain and branding support
  - Incident management and notifications
  - Historical uptime statistics and reporting
  - Multi-language support
  - API for external integrations
  - Minimal resource usage with fast loading
- **Self-host:** Docker, Node.js, or deploy to Vercel/Netlify
- **Why it's useful:** Perfect for agencies managing multiple client services. Create professional status pages that build customer confidence and reduce support tickets during outages.
- **Added:** 2026-03-24

### Uptrace
- **Repo:** [uptrace/uptrace](https://github.com/uptrace/uptrace)
- **Stars:** 3.5K ⭐
- **Stack:** Go, TypeScript, ClickHouse, PostgreSQL, OpenTelemetry
- **License:** Other (Custom open-source license)
- **What it does:** Open-source APM platform supporting distributed tracing, metrics, and logs with OpenTelemetry - cost-effective Datadog alternative with 10x lower costs.
- **Key features:**
  - Single UI for traces, metrics, and logs
  - 50+ pre-built dashboards automatically generated
  - Service graph and chart annotations
  - SQL-like query language for spans aggregation
  - Promql-like language for metrics aggregation
  - Grafana compatibility as Tempo/Prometheus datasource
  - SSO support with OpenID Connect
  - Efficient processing: 10K+ spans/second on single core
- **Self-host:** Docker Compose with ClickHouse, PostgreSQL, and Redis
- **Why it's useful:** Perfect for agencies needing comprehensive observability without Datadog's pricing. Processes billions of spans on single server with excellent compression and performance.
- **Added:** 2026-03-28

### OpenStatus
- **Repo:** [openstatusHQ/openstatus](https://github.com/openstatusHQ/openstatus)
- **Stars:** 8.5K ⭐
- **Stack:** TypeScript, Next.js, Tailwind CSS, SQLite, Turso
- **License:** AGPL-3.0
- **What it does:** Open-source status page with uptime monitoring and API monitoring as code - modern alternative to StatusPage and Better Uptime.
- **Key features:**
  - Beautiful status page with custom domains and branding
  - Global uptime monitoring from 28 regions
  - API monitoring with response time tracking
  - Incident management with automated notifications
  - Monitoring as code with configuration files
  - Real-time dashboards and historical analytics
  - Webhook integrations and alerting
  - Public API for external integrations
- **Self-host:** Docker containers with SQLite/Turso database
- **Why it's useful:** Perfect StatusPage/Better Uptime replacement for agencies managing multiple client services. Create professional status pages that build customer confidence and provide transparent communication during outages.
- **Added:** 2026-04-01

### Uptime Kuma
- **Repo:** [louislam/uptime-kuma](https://github.com/louislam/uptime-kuma)
- **Stars:** 84.8K ⭐
- **Stack:** Node.js, Vue.js, SQLite
- **License:** MIT
- **What it does:** Fancy, easy-to-use self-hosted monitoring tool with beautiful UI and comprehensive notification support - popular alternative to commercial uptime services.
- **Key features:**
  - Monitor HTTP(s), TCP, Ping, DNS, WebSocket, Docker containers, and more
  - Beautiful reactive UI with real-time status updates
  - 90+ notification services (Telegram, Discord, Slack, Email, etc.)
  - Multiple status pages with custom domain mapping
  - Certificate monitoring and SSL expiration alerts
  - 2FA authentication and proxy support
  - Ping charts and historical uptime statistics
  - 20-second monitoring intervals with customizable settings
- **Self-host:** Docker Compose, single Docker container, or Node.js installation
- **Why it's useful:** Perfect Pingdom/UptimeRobot replacement for agencies monitoring client infrastructure. Beautiful interface makes it easy for clients to understand their service status, while comprehensive notifications ensure quick incident response.
- **Added:** 2026-04-04

### Beszel
- **Repo:** [henrygd/beszel](https://github.com/henrygd/beszel)
- **Stars:** 25,637 (checked 2026-09-23)
- **License:** MIT
- **What it does:** Lightweight server and Docker resource monitoring with historical metrics and configurable alerts.
- **Self-host:** Docker hub and agent; PocketBase-backed web dashboard.
- **Why it's useful:** Track client-host CPU, memory, disk and container usage; complements uptime-only checks.
- **Latest commit checked:** 2026-09-21
- **Source:** Repository README and GitHub repository/commit metadata.
- **Added:** 2026-09-23


### changedetection.io
- **Repo:** [dgtlmoon/changedetection.io](https://github.com/dgtlmoon/changedetection.io)
- **Stars:** 34,546 (checked 2026-09-26)
- **License:** Apache-2.0
- **What it does:** Monitor website content changes, prices and restocks, with notifications via email and webhooks.
- **Self-host:** Docker or Docker Compose; optional browser-backed fetching for JavaScript-heavy pages.
- **Why it's useful:** Track competitor pricing and important client-site content changes; complements uptime checks.
- **Latest commit checked:** 2026-09-25
- **Source:** Repository README and GitHub repository/commit metadata.
- **Added:** 2026-09-26


### Healthchecks
- **Repo:** [healthchecks/healthchecks](https://github.com/healthchecks/healthchecks)
- **Stars:** 10,370 (checked 2026-09-30)
- **License:** BSD-3-Clause
- **What it does:** Monitor cron jobs and background tasks through HTTP/email pings, alerting when expected pings are late.
- **Self-host:** Official Docker image or Python/Django installation.
- **Why it's useful:** Detect missed backups and scheduled automation runs; complements the website-uptime monitors already listed.
- **Latest commit checked:** 2026-09-28
- **Source:** Repository README and GitHub repository/commit metadata; not runtime-tested or visually inspected.
- **Added:** 2026-09-30


### Metabase
- **Repo:** [metabase/metabase](https://github.com/metabase/metabase)
- **Stars:** 49,606 (checked 2026-10-11)
- **License:** AGPL Open Source edition; commercial editions use separate commercial terms.
- **What it does:** Business intelligence with a visual question builder, SQL editor and interactive dashboards.
- **Self-host:** Docker or Java JAR; official installation documentation. [Documentation](https://www.metabase.com/docs/latest/installation-and-operation/installing-metabase).
- **Why it's useful:** Adds business reporting over operational databases rather than website-traffic analytics.
- **Latest commit checked:** 2026-10-10
- **Source:** Repository README and GitHub repository/commit metadata; not runtime-tested. Rendered-site inspection unavailable because PinchTab was offline.
- **Added:** 2026-10-11



---

## Content & CMS

### Payload
- **Repo:** [payloadcms/payload](https://github.com/payloadcms/payload)
- **Stars:** 41.2K ⭐
- **Stack:** TypeScript, Next.js, React, MongoDB, PostgreSQL, Express
- **License:** MIT
- **What it does:** Open-source, fullstack Next.js framework giving instant backend superpowers with TypeScript admin panel and headless CMS.
- **Key features:**
  - Next.js native CMS that installs in existing /app folder
  - 100% TypeScript backend and admin panel
  - Works as both app framework & headless CMS
  - Deploy anywhere including serverless on Vercel for free
  - Query database in React Server Components
  - Fully extensible admin and backend
  - No vendor lock-in, self-hosted control
- **Self-host:** Docker, Vercel, Railway, or from source with MongoDB/PostgreSQL
- **Why it's useful:** Perfect modern CMS for client projects. Combines frontend and backend in same codebase, eliminating the need for separate WordPress installations or expensive SaaS CMSs.
- **Added:** 2026-03-16

### Directus
- **Repo:** [directus/directus](https://github.com/directus/directus)
- **Stars:** 34.5K ⭐
- **Stack:** TypeScript, Vue.js, Node.js, SQL databases
- **License:** GPL
- **What it does:** Flexible backend that turns any SQL database into a headless CMS, admin panels, or apps with custom UI and instant APIs.
- **Key features:**
  - Works with existing SQL databases (no migration required)
  - Supports PostgreSQL, MySQL, SQLite, Oracle, MariaDB, MS-SQL
  - Real-time REST & GraphQL APIs
  - Modern Vue.js dashboard for non-technical users
  - Completely white-label and extensible
  - Role-based permissions and authentication
  - File storage and digital asset management
- **Self-host:** Docker, Docker Compose, or from source with any SQL database
- **Why it's useful:** Ideal for agencies working with existing client databases. Can retrofit any legacy database with modern API and admin interface without data migration.
- **Added:** 2026-03-16

### Weblate
- **Repo:** [WeblateOrg/weblate](https://github.com/WeblateOrg/weblate)
- **Stars:** 6,111 (checked 2026-10-12)
- **License:** GPL-3.0-or-later
- **What it does:** Web-based localization platform with tight version-control integration.
- **Self-host:** Self-managed installation; official guide: https://docs.weblate.org/en/latest/admin/install.html.
- **Why it's useful:** Adds translation management for multilingual client websites and applications, distinct from content management.
- **Latest commit checked:** 2026-10-11
- **Source:** Repository README and GitHub repository/commit metadata; not runtime-tested. Rendered-site inspection unavailable because PinchTab was offline.
- **Added:** 2026-10-12


---

## E-Commerce

### Medusa
- **Repo:** [medusajs/medusa](https://github.com/medusajs/medusa)
- **Stars:** 32.4K ⭐
- **Stack:** TypeScript, Node.js, React, PostgreSQL, Redis
- **License:** MIT
- **What it does:** Open-source, composable commerce platform with built-in framework for customization - modern alternative to Shopify Plus and Magento.
- **Key features:**
  - Modular architecture with plugins and customizable modules
  - Multi-channel selling (web, mobile, social commerce, marketplaces)
  - Advanced order management and inventory tracking
  - Flexible pricing rules and promotions engine
  - Multi-currency and multi-region support
  - Built-in admin dashboard and customer portal
  - Extensive API for headless commerce setups
  - Integration with payment providers and shipping services
- **Self-host:** Docker, Railway, or deploy to any Node.js hosting provider
- **Why it's useful:** Perfect for building custom e-commerce solutions without the constraints of SaaS platforms. Ideal for agencies creating unique shopping experiences with full control over functionality and data.
- **Added:** 2026-03-19

---

## AI & Machine Learning

### Dify
- **Repo:** [langgenius/dify](https://github.com/langgenius/dify)
- **Stars:** 132.9K ⭐
- **Stack:** TypeScript, Python, Next.js, Flask, PostgreSQL, Redis, Celery
- **License:** Custom open-source (Apache-style with additional terms)
- **What it does:** Production-ready platform for building, deploying, and managing AI applications and agentic workflows with visual canvas.
- **Key features:**
  - Visual workflow builder for AI agent chains
  - Support for 200+ LLM providers (OpenAI, Anthropic, local models)
  - RAG knowledge base with document processing
  - Agent creation with tools and memory
  - API endpoints for AI app integration
  - Model management and prompt engineering
  - Analytics and observability dashboard
- **Self-host:** Docker Compose, Kubernetes, or cloud deployment with PostgreSQL + Redis
- **Why it's useful:** Build AI-powered features for client projects without vendor lock-in. Perfect for creating custom ChatGPT-like apps, knowledge bases, and automated workflows.
- **Added:** 2026-03-16

### Mem0
- **Repo:** [mem0ai/mem0](https://github.com/mem0ai/mem0)
- **Stars:** 51.0K ⭐
- **Stack:** Python
- **License:** Apache 2.0
- **What it does:** Universal memory layer for AI agents and assistants, enabling personalized and context-aware AI interactions through intelligent long-term memory management.
- **Key features:**
  - Multi-level memory (user, session, agent-specific)
  - 26% accuracy improvement over OpenAI Memory
  - Hybrid database approach for scalable memory retrieval
  - Cross-platform memory persistence and synchronization
  - Memory analytics with TTL, size, and access tracking
  - SOC 2 & HIPAA compliance with BYOK (Bring Your Own Keys)
  - Integration with major LLM providers
  - Personalized AI experiences without vendor lock-in
- **Self-host:** Python package with local or cloud database backends
- **Why it's useful:** Essential for agencies building personalized AI assistants and chatbots. Eliminates expensive memory-as-a-service costs while providing enterprise-grade memory capabilities for client AI applications.
- **Added:** 2026-03-26

### OpenViking
- **Repo:** [volcengine/OpenViking](https://github.com/volcengine/OpenViking)
- **Stars:** 19.3K ⭐
- **Stack:** Python, FastAPI, PostgreSQL, Redis, Vector databases
- **License:** Apache 2.0
- **What it does:** Open-source context database designed specifically for AI agents, unifying the management of context (memory, resources, and skills) through a file system paradigm.
- **Key features:**
  - File system paradigm for organizing AI agent context and resources
  - Hierarchical context delivery with inheritance and scoping
  - Self-evolving knowledge base with automated context updates
  - Integration with OpenClaw and other AI agent frameworks
  - Multi-modal context storage (text, images, documents, code)
  - Vector-based semantic search and retrieval
  - Plugin system for extending functionality
  - RESTful API for programmatic access and management
- **Self-host:** Docker Compose with PostgreSQL, Redis, and vector database backends
- **Why it's useful:** Perfect for agencies building complex AI agent systems that need persistent context and memory. Eliminates vendor lock-in for AI memory services while providing advanced context management for sophisticated AI workflows.
- **Added:** 2026-03-27

### Onyx
- **Repo:** [onyx-dot-app/onyx](https://github.com/onyx-dot-app/onyx)
- **Stars:** 19.7K ⭐
- **Stack:** Python, TypeScript, React, PostgreSQL
- **License:** MIT
- **What it does:** Feature-rich, self-hostable Chat UI that works with any LLM - comprehensive alternative to ChatGPT UI with agents, web search, RAG, and 40+ knowledge connectors.
- **Key features:**
  - Custom AI Agents with unique instructions, knowledge and actions
  - Web search integration with Google PSE, Exa, Serper, and Firecrawl
  - Best-in-class hybrid search + knowledge graph for RAG
  - 40+ application connectors for knowledge ingestion
  - Deep research capabilities with agentic multi-step search
  - Code interpreter for data analysis and file generation
  - Image generation and MCP (Model Context Protocol) support
  - Enterprise features: SSO, RBAC, document permissioning
- **Self-host:** Docker, Kubernetes, or one-command installation with PostgreSQL
- **Why it's useful:** Perfect ChatGPT alternative for agencies wanting full control over AI workflows. Eliminates OpenAI dependency while providing enterprise-grade features for client AI applications and knowledge management.
- **Added:** 2026-03-29

### Dexter
- **Repo:** [virattt/dexter](https://github.com/virattt/dexter)
- **Stars:** 20.1K ⭐
- **Stack:** TypeScript, Bun runtime
- **License:** MIT
- **What it does:** Autonomous financial research agent that performs deep analysis using task planning, self-reflection, and real-time market data - specialized AI assistant for financial research.
- **Key features:**
  - Intelligent task planning for complex financial queries
  - Autonomous execution with real-time financial data access
  - Self-validation and iterative result refinement
  - Income statements, balance sheets, and cash flow analysis
  - WhatsApp gateway for mobile financial research
  - Built-in safety features with loop detection and step limits
  - Support for multiple LLM providers (OpenAI, Anthropic, local models)
  - Comprehensive evaluation suite with LangSmith tracking
- **Self-host:** Bun runtime installation with Docker support for dependencies
- **Why it's useful:** Essential for agencies providing financial analysis services or investment research. Eliminates expensive Bloomberg Terminal subscriptions while providing AI-powered financial research capabilities with full data control.
- **Added:** 2026-03-29

### Airi
- **Repo:** [moeru-ai/airi](https://github.com/moeru-ai/airi)
- **Stars:** 36.2K ⭐
- **Stack:** TypeScript
- **License:** MIT
- **What it does:** Self-hosted AI companion platform enabling personalized, interactive AI characters with voice chat, gaming integration, and cross-platform support.
- **Key features:**
  - Real-time voice chat with natural conversation flow
  - Gaming integration (Minecraft, Factorio) for interactive experiences
  - Custom AI personality creation and character development
  - Cross-platform support (Web, macOS, Windows)
  - Self-hosted with complete data privacy and control
  - Extensible plugin system for custom functionality
  - Multi-modal interaction (text, voice, actions)
  - Local AI model support with cloud provider options
- **Self-host:** Docker deployment or native installation with local AI models
- **Why it's useful:** Perfect for agencies exploring interactive AI experiences or building custom AI assistants for clients. Provides foundation for creating personalized AI companions without relying on proprietary platforms, ideal for entertainment, education, or customer service applications.
- **Added:** 2026-03-30

### Langfuse
- **Repo:** [langfuse/langfuse](https://github.com/langfuse/langfuse)
- **Stars:** 24.1K ⭐
- **Stack:** TypeScript, Next.js, Prisma, PostgreSQL
- **License:** Other (Custom open-source license)
- **What it does:** Open-source LLM engineering platform providing comprehensive observability, metrics, evaluations, and prompt management for AI applications.
- **Key features:**
  - LLM observability with detailed tracing and metrics
  - Prompt management and versioning system
  - Model evaluation and testing framework
  - Playground for testing prompts and models
  - Dataset management for training and evaluation
  - OpenTelemetry integration for standard observability
  - Integration with LangChain, OpenAI SDK, LiteLLM
  - Cost tracking and performance analytics
- **Self-host:** Docker Compose, Kubernetes, or from source with PostgreSQL
- **Why it's useful:** Essential for agencies building AI applications. Provides comprehensive monitoring, debugging, and optimization tools for LLM-powered features without expensive observability subscriptions.
- **Added:** 2026-04-01

### LibreChat
- **Repo:** [LibreChat-AI/LibreChat](https://github.com/LibreChat-AI/LibreChat)
- **Stars:** 35.2K ⭐
- **Stack:** TypeScript, React, Node.js, MongoDB, Redis
- **License:** MIT
- **What it does:** Enhanced ChatGPT clone with agents, MCP support, multi-provider AI integration, and comprehensive self-hosting capabilities.
- **Key features:**
  - Support for 20+ AI providers (OpenAI, Anthropic, Google, Groq, local models via Ollama)
  - AI Agents with marketplace and collaborative sharing
  - Model Context Protocol (MCP) integration for tools
  - Code interpreter with secure sandboxed execution (Python, Node.js, Go, etc.)
  - Generative UI with React/HTML artifacts
  - Web search integration and RAG capabilities
  - Multi-user authentication and granular permissions
  - Resumable streams and multi-device sync
- **Self-host:** Docker Compose, Kubernetes, or from source with MongoDB/PostgreSQL
- **Why it's useful:** Perfect self-hosted ChatGPT alternative for agencies wanting full control over AI conversations. Eliminates OpenAI dependency while providing enterprise-grade features like agents, code execution, and multi-provider support.
- **Added:** 2026-04-04

### Open WebUI
- **Repo:** [open-webui/open-webui](https://github.com/open-webui/open-webui)
- **Stars:** 84.4K ⭐
- **Stack:** Python, Svelte, Docker
- **License:** MIT
- **What it does:** User-friendly, extensible AI interface supporting Ollama and OpenAI-compatible APIs with built-in RAG engine - completely offline AI deployment solution.
- **Key features:**
  - Seamless Ollama and OpenAI API integration
  - Built-in RAG inference engine for knowledge bases
  - Native Python function calling and tools workspace
  - Voice/video calls with multiple STT/TTS providers
  - Model builder for custom Ollama models and characters
  - Progressive Web App (PWA) with offline support
  - Granular user permissions and role management
  - Full Markdown/LaTeX support with responsive design
- **Self-host:** Docker, Kubernetes, or pip installation with local/cloud AI models
- **Why it's useful:** Essential for agencies deploying local AI infrastructure. Provides ChatGPT-like experience with complete offline capability, perfect for sensitive client data and custom AI workflows without cloud dependencies.
- **Added:** 2026-04-04

### Kronos
- **Repo:** [shiyu-coder/Kronos](https://github.com/shiyu-coder/Kronos)
- **Stars:** 52.9K ⭐
- **Stack:** Python, Transformers, PyTorch
- **License:** MIT
- **What it does:** First open-source foundation model for financial candlesticks (K-lines), trained on data from 45+ global exchanges — the "language" of financial markets.
- **Key features:**
  - Specialized K-line tokenizer for OHLCV data quantization
  - Autoregressive Transformer pre-trained on hierarchical discrete tokens
  - Handles high-noise financial data characteristics
  - Fine-tuning scripts for custom financial tasks
  - AAAI 2026 accepted paper with full arXiv documentation
- **Self-host:** Download checkpoints and run inference locally; HuggingFace model available
- **Why it's useful:** Enables financial AI applications — market analysis, trading signal generation, risk assessment — with a purpose-built model rather than generic LLMs.
- **Added:** 2026-04-13

### LiteLLM
- **Repo:** [BerriAI/litellm](https://github.com/BerriAI/litellm)
- **Stars:** 59,672 (checked 2026-09-27)
- **License:** MIT core; enterprise/ separately licensed
- **What it does:** Self-hosted AI gateway with a unified interface for LLM providers, virtual keys, spend tracking and load balancing.
- **Self-host:** Docker image or Python-based proxy server; gateway includes an admin dashboard.
- **Why it's useful:** Centralize model access and track AI usage across agency applications.
- **Latest commit checked:** 2026-09-26
- **Source:** Repository README, LICENSE and GitHub repository/commit metadata.
- **Discovery check:** Jev relevance 2.99/3; duplicate and source review completed. Deployment not tested.
- **Added:** 2026-09-27


### LibreTranslate
- **Repo:** [LibreTranslate/LibreTranslate](https://github.com/LibreTranslate/LibreTranslate)
- **Stars:** 17,151 (checked 2026-10-23)
- **License:** AGPL-3.0
- **What it does:** Self-hosted machine translation API powered by Argos Translate, without proprietary translation services.
- **Self-host:** Run the translation API on your own infrastructure; official quickstart: https://docs.libretranslate.com/.
- **Why it's useful:** Adds machine translation for multilingual content workflows alongside proofreading and localization management.
- **Latest commit checked:** 2026-10-12
- **Source:** Upstream README and GitHub metadata; Jev relevance 2.89/3, manually reviewed for usefulness and topic overlap. Not runtime-tested or visually inspected (PinchTab unavailable).
- **Added:** 2026-10-23


---

## DevOps & Infrastructure

### Dokploy
- **Repo:** [Dokploy/dokploy](https://github.com/Dokploy/dokploy)
- **Stars:** 31.8K ⭐
- **Stack:** TypeScript, Next.js, Node.js, Docker, PostgreSQL
- **License:** Other (Custom open-source license)
- **What it does:** Open-source deployment platform providing simple PaaS functionality - self-hosted alternative to Vercel, Netlify, and Heroku.
- **Key features:**
  - Git-based deployments with automatic builds
  - Multi-server deployment and management
  - Built-in database support (PostgreSQL, MySQL, MariaDB, MongoDB)
  - Docker Compose and Dockerfile support
  - SSL certificate automation (Let's Encrypt)
  - Real-time deployment monitoring and logs
  - Environment variable management
  - Backup and restore functionality
- **Self-host:** Single Docker container or full installation on VPS with Docker
- **Why it's useful:** Perfect for agencies wanting Heroku-like simplicity without vendor lock-in or monthly costs. Ideal for deploying client applications with full control over infrastructure and zero platform fees.
- **Added:** 2026-03-22

### Coolify
- **Repo:** [coollabsio/coolify](https://github.com/coollabsio/coolify)
- **Stars:** 52.1K ⭐
- **Stack:** PHP, Laravel, Livewire, TailwindCSS, Docker, Alpine Linux
- **License:** Apache 2.0
- **What it does:** Open-source, self-hostable PaaS alternative to Vercel, Heroku & Netlify that lets you easily deploy static sites, databases, full-stack applications and 280+ one-click services.
- **Key features:**
  - Deploy from Git repositories with automatic CI/CD pipelines
  - 280+ pre-configured one-click services (WordPress, PostgreSQL, Redis, etc.)
  - Multi-server management with SSH-based deployment
  - Automatic SSL certificate management with Let's Encrypt
  - Built-in monitoring with resource usage tracking
  - Team collaboration with role-based permissions
  - Webhook support for external integrations
  - Docker Compose support with custom configurations
- **Self-host:** Docker installation on any Linux server with SSH access
- **Why it's useful:** More comprehensive than Dokploy with 280+ services and mature ecosystem. Perfect for agencies managing multiple client applications and databases with enterprise-grade features but self-hosted control.
- **Added:** 2026-03-27

### OpenCTI
- **Repo:** [OpenCTI-Platform/opencti](https://github.com/OpenCTI-Platform/opencti)
- **Stars:** 9.0K ⭐
- **Stack:** TypeScript, React, Python, GraphQL, ElasticSearch, Redis
- **License:** Other (Apache 2.0 style)
- **What it does:** Open cyber threat intelligence platform for managing and analyzing security threats, vulnerabilities, and indicators of compromise.
- **Key features:**
  - STIX 2.1 compliant threat intelligence modeling
  - Real-time data ingestion from multiple threat feeds
  - Interactive knowledge graph visualization
  - Collaborative threat analysis and reporting
  - Automated threat hunting and detection rules
  - Integration with SIEM and security tools via APIs
  - Multi-tenancy and role-based access control
  - Import/export capabilities for threat data sharing
- **Self-host:** Docker Compose with ElasticSearch, Redis, and MinIO
- **Why it's useful:** Essential for agencies handling cybersecurity consulting or managing security infrastructure. Provides enterprise-grade threat intelligence capabilities without expensive commercial tools.
- **Added:** 2026-03-19

### Infisical
- **Repo:** [Infisical/infisical](https://github.com/Infisical/infisical)
- **Stars:** 29,452 (checked 2026-09-27)
- **License:** MIT Expat core; ee/ enterprise features separately licensed
- **What it does:** Manage application secrets centrally and inject them into development and CI/CD through its CLI, SDKs or API.
- **Self-host:** Docker Compose; official self-hosting documentation available.
- **Why it's useful:** Replace scattered environment-file workflows with a dedicated secrets-management service.
- **Latest commit checked:** 2026-09-26
- **Source:** Repository README, LICENSE and GitHub repository/commit metadata.
- **Discovery check:** Jev relevance 2.97/3; duplicate and source review completed. Deployment not tested.
- **Added:** 2026-09-27


### restic
- **Repo:** [restic/restic](https://github.com/restic/restic)
- **Stars:** 36,352 (checked 2026-10-01)
- **License:** BSD-2-Clause
- **What it does:** Encrypted, deduplicated file backups with snapshot restoration and local, SFTP or S3-compatible storage.
- **Self-host:** Standalone binary on Linux, macOS or Windows; point it at storage you control.
- **Why it's useful:** Back up files and application data; complements the database-focused Databasus entry.
- **Latest commit checked:** 2026-09-25
- **Source:** Repository README and GitHub repository/commit metadata; not runtime-tested or visually inspected.
- **Added:** 2026-10-01


### Homepage
- **Repo:** [gethomepage/homepage](https://github.com/gethomepage/homepage)
- **Stars:** 32,925 (checked 2026-10-01)
- **License:** GPL-3.0
- **What it does:** Configurable service dashboard with bookmarks, Docker integration and service-status widgets.
- **Self-host:** Docker Compose or Node.js source installation; put behind an authenticated reverse proxy or VPN because it has no built-in authentication.
- **Why it's useful:** Provide one launchpad for self-hosted tools; complements monitoring rather than replacing it.
- **Latest commit checked:** 2026-09-30
- **Source:** Repository README and GitHub repository/commit metadata; not runtime-tested or visually inspected.
- **Added:** 2026-10-01


### Semaphore UI
- **Repo:** [semaphoreui/semaphore](https://github.com/semaphoreui/semaphore)
- **Stars:** 14,237 (checked 2026-10-07)
- **License:** MIT
- **What it does:** Web interface for running and scheduling Ansible playbooks, Terraform/OpenTofu and shell scripts, with access control and failed-task notifications.
- **Self-host:** Docker, binary, or Debian/RPM package; Docker setup documented in the repository README.
- **Why it's useful:** Give repeatable infrastructure operations a shared execution interface; complements general-purpose workflow tools and deployment hosts already listed.
- **Latest commit checked:** 2026-10-04
- **Source:** Repository README and GitHub repository/commit metadata; not runtime-tested or visually inspected.
- **Discovery check:** Jev relevance 2.99/3; duplicate and category-overlap review completed.
- **Added:** 2026-10-07

### NetBox
- **Repo:** [netbox-community/netbox](https://github.com/netbox-community/netbox)
- **Stars:** 21,660 (checked 2026-10-07)
- **License:** Apache-2.0
- **What it does:** Network source of truth for IP addresses, VLANs, devices, racks and cables, with APIs and configuration rendering; does not directly configure network nodes.
- **Self-host:** Python/Django application with PostgreSQL and Redis; established installation uses a release archive or Git checkout. [Installation guide](https://netboxlabs.com/docs/netbox/installation/).
- **Why it's useful:** Document client network infrastructure and feed automation; complements Snipe-IT equipment assignments with network-specific IPAM/DCIM.
- **Latest commit checked:** 2026-10-06
- **Source:** Repository README, official installation guide and GitHub repository/commit metadata; not runtime-tested or visually inspected.
- **Discovery check:** Jev relevance 2.96/3; duplicate and category-overlap review completed.
- **Added:** 2026-10-07


### BunkerWeb
- **Repo:** [bunkerity/bunkerweb](https://github.com/bunkerity/bunkerweb)
- **Stars:** 11,053 (checked 2026-10-08)
- **License:** AGPL-3.0
- **What it does:** NGINX-based reverse proxy and web application firewall with ModSecurity and the OWASP Core Rule Set.
- **Self-host:** Docker, Linux, Docker Swarm or Kubernetes; configuration through environment settings or a web UI.
- **Why it's useful:** Adds a dedicated WAF capability for self-hosted client services, distinct from the existing monitoring and threat-intelligence tools.
- **Latest commit checked:** 2026-09-21
- **Source:** Repository README and GitHub repository/commit metadata; not runtime-tested. Rendered-site inspection unavailable because PinchTab was offline.
- **Added:** 2026-10-08


### MeshCentral
- **Repo:** [Ylianst/MeshCentral](https://github.com/Ylianst/MeshCentral)
- **Stars:** 7,377 (checked 2026-10-11)
- **License:** Apache-2.0
- **What it does:** Web-based remote desktop, terminal and file management for computers running its agent.
- **Self-host:** Run your own management web server and install agents on managed devices. [Documentation](https://ylianst.github.io/MeshCentral/).
- **Why it's useful:** Adds remote IT support capabilities beyond the inventory tracking already covered by Snipe-IT.
- **Latest commit checked:** 2026-09-24
- **Source:** Repository README and GitHub repository/commit metadata; not runtime-tested. Rendered-site inspection unavailable because PinchTab was offline.
- **Added:** 2026-10-11

### Technitium DNS Server
- **Repo:** [TechnitiumSoftware/DnsServer](https://github.com/TechnitiumSoftware/DnsServer)
- **Stars:** 10,595 (checked 2026-12-14)
- **License:** GPL-3.0
- **What it does:** Technitium DNS Server handles domain name lookups and records network activity in DNS logs.
- **Self-host:** A Docker image is available on Docker Hub for self-hosting.
- **Why it's useful:** A home user can review DNS logs to see which domains their network requests.
- **Latest commit checked:** [2026-12-05](https://github.com/TechnitiumSoftware/DnsServer/commit/9c16176002f17d88a255180d2668169411dc39e7)
- **Source:** [Upstream README](https://github.com/TechnitiumSoftware/DnsServer#readme)
- **Added:** 2026-12-14

---

## Auth & Identity

### ZITADEL
- **Repo:** [zitadel/zitadel](https://github.com/zitadel/zitadel)
- **Stars:** 13.3K ⭐
- **Stack:** Go, TypeScript, Angular, PostgreSQL, gRPC, REST APIs
- **License:** AGPL-3.0 (with Apache 2.0/MIT exceptions)
- **What it does:** Open-source identity and access management platform built for teams needing enterprise-grade authentication with multi-tenancy.
- **Key features:**
  - SSO, MFA, Passkeys (FIDO2), OIDC, SAML, SCIM support
  - Native multi-tenancy with infrastructure-level isolation
  - Comprehensive audit trail with event-driven architecture
  - API-first design with gRPC, connectRPC, and REST
  - Zero-downtime updates and horizontal scalability
  - Custom branding and B2B organization management
  - Actions/webhooks for token enrichment and workflows
- **Self-host:** Docker, Kubernetes, or Docker Compose with PostgreSQL
- **Why it's useful:** Perfect Auth0/Okta replacement for agencies building B2B SaaS. Handles complex multi-tenant authentication, SSO, and identity brokering without vendor lock-in.
- **Added:** 2026-03-20

### Hexclave
- **Repo:** [hexclave/hexclave](https://github.com/hexclave/hexclave)
- **Stars:** 4.5K ⭐
- **Stack:** TypeScript, Next.js, React, PostgreSQL, Prisma
- **License:** MIT and AGPL-3.0 (dual license)
- **What it does:** Formerly Stack Auth. Manage sign-in, accounts and team access for a web application.
- **Key features:**
  - Complete authentication components (OAuth, password, magic links, passkeys)
  - Multi-tenancy and team management with role-based access control
  - User dashboard with analytics and management tools
  - Account settings pages with zero configuration required
  - OAuth connections management for third-party APIs
  - User impersonation for debugging and support
  - Automatic email system with WYSIWYG editor
  - Machine-to-machine (M2M) authentication
- **Self-host:** Export user data and self-host at any time with optional managed service
- **Why it's useful:** Add sign-in and account management without building a password reset or team invitation flow from scratch.
- **Added:** 2026-03-31

### Password Pusher
- **Repo:** [pglombardo/PasswordPusher](https://github.com/pglombardo/PasswordPusher)
- **Stars:** 3,210 (checked 2026-10-03)
- **License:** Apache-2.0
- **What it does:** Share sensitive text through links that expire after a configured time or number of views, with audit logging.
- **Self-host:** Docker Compose; separate commercial Pro edition available.
- **Why it's useful:** Use expiring links for handovers; complements persistent secrets storage rather than replacing it.
- **Latest commit checked:** 2026-10-02
- **Source:** Repository README and GitHub repository/commit metadata; not runtime-tested or visually inspected.
- **Added:** 2026-10-03


### Vaultwarden
- **Repo:** [dani-garcia/vaultwarden](https://github.com/dani-garcia/vaultwarden)
- **Stars:** 68,862 (checked 2026-10-12)
- **License:** AGPL-3.0
- **What it does:** Unofficial Bitwarden-compatible server for personal and shared team password vaults.
- **Self-host:** Docker or Docker Compose; HTTPS required for the web vault.
- **Why it's useful:** Adds persistent team password management alongside Infisical developer secrets and Password Pusher expiring links.
- **Latest commit checked:** 2026-10-10
- **Source:** Repository README and GitHub repository/commit metadata; not runtime-tested. Rendered-site inspection unavailable because PinchTab was offline.
- **Added:** 2026-10-12


---

## Forms & Surveys

### Formbricks
- **Repo:** [formbricks/formbricks](https://github.com/formbricks/formbricks)
- **Stars:** 12.0K ⭐
- **Stack:** TypeScript, Next.js, React, Prisma, PostgreSQL, Tailwind CSS
- **License:** Custom open-source (AGPL-style)
- **What it does:** Open source Qualtrics alternative for in-app, website, link and email surveys with privacy-first experience management.
- **Key features:**
  - In-app surveys triggered by user actions
  - Website overlay surveys and popups
  - Email and link surveys with beautiful templates
  - Real-time response analytics and insights
  - GDPR compliant data collection
  - Custom branding and white-label options
  - Webhook integrations and API access
- **Self-host:** Docker, Kubernetes, or from source with PostgreSQL
- **Why it's useful:** Perfect Typeform/Qualtrics replacement for client feedback collection, NPS surveys, and user research. Essential for gathering insights without expensive monthly fees.
- **Added:** 2026-03-16

### Fider
- **Repo:** [getfider/fider](https://github.com/getfider/fider)
- **Stars:** 4,586 (checked 2026-10-24)
- **License:** AGPL-3.0
- **What it does:** Customer feedback portal for feature requests and suggestions.
- **Self-host:** Docker; official self-hosting documentation.
- **Why it's useful:** Collect product requests separately from Formbricks surveys and Plane issue tracking.
- **Latest commit checked:** 2026-10-21
- **Source:** Upstream README, GitHub metadata and self-hosting documentation/configuration; Jev relevance 2.97/3, manually reviewed for usefulness and overlap. Not runtime-tested or visually inspected (PinchTab unavailable).
- **Added:** 2026-10-24


---

## Email & Marketing

### Listmonk
- **Repo:** [knadh/listmonk](https://github.com/knadh/listmonk)
- **Stars:** 19.3K ⭐
- **Stack:** Go, PostgreSQL, Vue.js
- **License:** AGPL-3.0
- **What it does:** High-performance, self-hosted newsletter and mailing list manager packed into a single binary application.
- **Key features:**
  - Manage millions of subscribers with custom attributes
  - Beautiful responsive email templates
  - Campaign scheduling and automation
  - A/B testing and analytics
  - Bounce and complaint handling
  - Multi-list management with segmentation
  - REST API and webhook support
- **Self-host:** Single binary + PostgreSQL, Docker, or Docker Compose
- **Why it's useful:** Perfect Mailchimp/ConvertKit replacement for client newsletters and email marketing. No monthly fees, full data control, and handles large subscriber lists efficiently.
- **Added:** 2026-03-16

### Shlink
- **Repo:** [getshlink/shlink](https://github.com/getshlink/shlink)
- **Stars:** 5,308 (checked 2026-09-30)
- **License:** MIT
- **What it does:** Shorten URLs under your own domain using a REST API or CLI, with an optional web client.
- **Self-host:** Official Docker image or PHP with a supported SQL database.
- **Why it's useful:** Create branded client and campaign links without a hosted URL-shortening service.
- **Latest commit checked:** 2026-09-21
- **Source:** Repository README and GitHub repository/commit metadata; not runtime-tested or visually inspected.
- **Added:** 2026-09-30


### Plunk
- **Repo:** [useplunk/plunk](https://github.com/useplunk/plunk)
- **Stars:** 5,499 (checked 2026-10-02)
- **License:** AGPL-3.0
- **What it does:** Combines transactional email APIs, SMTP relay, campaigns and conditional email workflows.
- **Self-host:** Docker Compose; requires an AWS SES account for sending and configured domain/subdomains. [Hosting guide](https://docs.useplunk.com/self-hosting/introduction).
- **Why it's useful:** Adds application-email delivery and triggered workflows alongside Listmonk's newsletter use case; SES sending costs still apply.
- **Latest commit checked:** 2026-09-29
- **Source:** Repository README, GitHub repository/commit metadata and official hosting documentation; not runtime-tested or visually inspected.
- **Discovery check:** Jev relevance 2.95/3; repository and topic overlap reviewed.
- **Added:** 2026-10-02

### Stalwart
- **Repo:** [stalwartlabs/stalwart](https://github.com/stalwartlabs/stalwart)
- **Stars:** 14,902 (checked 2026-10-02)
- **License:** AGPL-3.0 or proprietary Stalwart Enterprise License v2; enterprise feature availability differs.
- **What it does:** Rust mail and collaboration server with IMAP/JMAP/SMTP, calendars, contacts and web administration.
- **Self-host:** Docker or native server installation. [Docker guide](https://stalw.art/docs/install/platform/docker/).
- **Why it's useful:** Adds self-managed mailbox infrastructure, distinct from campaign tools and transactional email platforms.
- **Adoption note:** Upstream README places 1.0 in the future; assess upgrade compatibility and mail operations before production adoption.
- **Latest commit checked:** 2026-10-01
- **Source:** Repository README, GitHub repository/commit metadata and official hosting documentation; not runtime-tested or visually inspected.
- **Discovery check:** Jev relevance 2.88/3; repository and topic overlap reviewed.
- **Added:** 2026-10-02


### Mautic
- **Repo:** [mautic/mautic](https://github.com/mautic/mautic)
- **Stars:** 10,822 (checked 2026-10-22)
- **License:** GPL-3.0-or-later
- **What it does:** Self-hosted marketing automation with segmentation and multi-channel campaigns.
- **Self-host:** Production release package or Composer installation.
- **Why it's useful:** Adds automated marketing campaigns beyond the existing newsletter sender.
- **Latest commit checked:** 2026-10-21
- **Source:** Upstream README, license and GitHub metadata; Jev relevance 2.96/3, manually reviewed for usefulness and category overlap. Not runtime-tested or visually inspected (PinchTab unavailable).
- **Added:** 2026-10-22


---

## Finance & Invoicing

### IDURAR
- **Repo:** [idurar/idurar-erp-crm](https://github.com/idurar/idurar-erp-crm)
- **Stars:** 8.3K ⭐
- **Stack:** JavaScript, React, Node.js, MongoDB, Express, Ant Design
- **License:** AGPL-3.0
- **What it does:** Comprehensive open-source ERP/CRM system with accounting, invoicing, inventory, and HR management - complete business management solution.
- **Key features:**
  - Integrated CRM with lead and customer management
  - Professional invoicing and quotation system
  - Inventory and warehouse management
  - Accounting and financial reporting
  - HR management with employee records
  - Project management and time tracking
  - Multi-currency and tax support
- **Self-host:** Docker, MERN stack deployment with MongoDB
- **Why it's useful:** All-in-one business management for agencies - replaces multiple SaaS tools with single integrated platform. Perfect for growing businesses needing ERP capabilities without enterprise pricing.
- **Added:** 2026-03-21

### Invoicerr
- **Repo:** [invoicerr-app/invoicerr](https://github.com/invoicerr-app/invoicerr)
- **Stars:** 656 ⭐
- **Stack:** TypeScript, React, NestJS, Prisma, PostgreSQL
- **License:** AGPL-3.0
- **What it does:** Freelance-focused invoicing app that lets you create quotes, generate invoices, track payments, and collect secure signatures.
- **Key features:**
  - Professional quote and invoice creation
  - Digital signature collection
  - Payment tracking and reminders
  - PDF generation and email delivery
  - Client management and contact database
  - Tax calculation and reporting
  - Multi-currency support
- **Self-host:** Docker Compose with PostgreSQL database
- **Why it's useful:** Perfect FreshBooks/QuickBooks alternative for freelance agencies. Eliminate monthly subscription costs while maintaining professional invoicing workflows for client billing.
- **Added:** 2026-03-18

### TaxHacker
- **Repo:** [vas3k/TaxHacker](https://github.com/vas3k/TaxHacker)
- **Stars:** 2.2K ⭐
- **Stack:** TypeScript, Next.js, Tailwind CSS, OpenAI/Gemini/Mistral APIs
- **License:** MIT
- **What it does:** Self-hosted AI-powered accounting app that automatically extracts data from receipts, invoices, and PDFs for expense and income tracking.
- **Key features:**
  - AI-powered OCR and data extraction from any document format
  - Multi-language and multi-currency support with automatic conversion
  - Custom AI prompts for extracting specific business data
  - Automatic categorization and item splitting
  - Project-based organization with filtering and reporting
  - Excel/CSV import/export for accountants and tax software
  - Support for multiple AI providers (OpenAI, Google, Mistral)
- **Self-host:** Docker Compose or Node.js with local file storage
- **Why it's useful:** Perfect for agencies and freelancers who need automated expense tracking without paying for Receipt Bank or similar SaaS. Eliminates manual data entry while maintaining full control over financial data.
- **Added:** 2026-03-23

### ERPNext
- **Repo:** [frappe/erpnext](https://github.com/frappe/erpnext)
- **Stars:** 32.4K ⭐
- **Stack:** Python, JavaScript, MariaDB/PostgreSQL, Redis, Node.js
- **License:** GPL-3.0
- **What it does:** Comprehensive open-source ERP system covering accounting, inventory, CRM, project management, and HR - complete NetSuite/SAP alternative.
- **Key features:**
  - Integrated accounting with multi-currency and tax support
  - CRM with lead management and sales pipeline tracking
  - Inventory management with warehouse and stock tracking
  - Project management with time tracking and billing
  - HR management with payroll and leave management
  - Manufacturing and production planning
  - Website and e-commerce integration
  - Workflow automation and custom app development
- **Self-host:** Docker, manual installation with Frappe Bench, or cloud hosting
- **Why it's useful:** Perfect all-in-one business management solution for growing agencies. Replaces multiple expensive SaaS tools (QuickBooks + Salesforce + Asana + HR software) with single integrated platform.
- **Added:** 2026-03-24

### OpenBB
- **Repo:** [openbq-org/OpenBB](https://github.com/openbq-org/OpenBB)
- **Stars:** 63.9K ⭐
- **Stack:** Python
- **License:** Other (Custom open-source)
- **What it does:** Financial data platform for analysts, quants and AI agents with access to 350+ financial datasets from dozens of data providers.
- **Key features:**
  - Access to 350+ financial datasets (stocks, bonds, ETFs, options, crypto)
  - Terminal interface for financial research and analysis
  - Python SDK for programmatic access and automation
  - AI agent integration for automated financial research
  - Real-time and historical market data
  - Custom dashboard creation and visualization
  - API endpoints for integration with trading systems
  - Support for institutional and retail data sources
- **Self-host:** Python package installation with local workspace setup
- **Why it's useful:** Perfect Bloomberg Terminal replacement for agencies handling financial analysis or fintech clients. Provides comprehensive financial data access without expensive subscriptions while enabling AI-powered financial research automation.
- **Added:** 2026-03-30

### Crater
- **Repo:** [crater-invoice-inc/crater](https://github.com/crater-invoice-inc/crater)
- **Stars:** 8.3K ⭐
- **Stack:** Laravel, Vue.js, PHP, MySQL, React Native
- **License:** AGPL-3.0
- **What it does:** Comprehensive open-source invoicing solution for individuals and businesses with web and mobile apps for expense tracking, payments, and professional invoice creation.
- **Key features:**
  - Professional invoice and estimate creation with customizable templates
  - Expense tracking and payment management
  - Multi-currency support and tax calculations
  - Customer and vendor management
  - Recurring invoices and payment reminders
  - Mobile apps for iOS and Android
  - Custom fields for invoices and estimates
  - Payment gateway integrations (Stripe, PayPal, Razorpay)
- **Self-host:** Laravel deployment with MySQL/PostgreSQL, or Docker installation
- **Why it's useful:** Perfect FreshBooks/QuickBooks alternative for freelancers and small agencies. Eliminates monthly subscription costs while providing professional invoicing capabilities with mobile access for on-the-go billing and expense tracking.
- **Added:** 2026-04-04

### Kimai
- **Repo:** [kimai/kimai](https://github.com/kimai/kimai)
- **Stars:** 5,043 (checked 2026-09-25)
- **License:** AGPL-3.0
- **What it does:** Track team time against customers and projects, then generate reports and invoices.
- **Self-host:** Docker images or a PHP web server with MariaDB/MySQL.
- **Why it's useful:** Manage billable agency work with project rates, budgets and a JSON API.
- **Latest commit checked:** 2026-09-15
- **Source:** Repository README and GitHub repository/commit metadata.
- **Added:** 2026-09-25


### Actual Budget
- **Repo:** [actualbudget/actual](https://github.com/actualbudget/actual)
- **Stars:** 29,723 (checked 2026-10-25)
- **License:** MIT
- **What it does:** Local-first personal finance and envelope budgeting with cross-device synchronization.
- **Self-host:** Docker or local Windows, macOS and Linux applications.
- **Why it's useful:** Adds personal budgeting alongside the catalog's business invoicing and market-research tools.
- **Latest commit checked:** 2026-10-24
- **Source:** Upstream README and GitHub repository/commit metadata; Jev relevance 2.91/3, manually reviewed for usefulness and topic overlap. Not runtime-tested or visually inspected (PinchTab connection refused).
- **Added:** 2026-10-25

### Firefly III
- **Repo:** [firefly-iii/firefly-iii](https://github.com/firefly-iii/firefly-iii)
- **Stars:** 25,465 (checked 2026-12-13)
- **License:** AGPL-3.0
- **What it does:** Track income and expenses in a double-entry ledger with recurring transactions and custom categorization rules.
- **Self-host:** Use the [official Docker Compose setup](https://github.com/firefly-iii/docker) with MariaDB.
- **Why it's useful:** Set up a rule for each software vendor, then review recurring subscription costs by category at the end of the month.
- **Latest commit checked:** [2026-12-11](https://github.com/firefly-iii/firefly-iii/commit/37bd1f624c17b86228906d2facac76040c11af2d)
- **Source:** [Project README](https://github.com/firefly-iii/firefly-iii#readme)
- **Added:** 2026-12-13

### Frappe HR
- **Repo:** [frappe/hrms](https://github.com/frappe/hrms)
- **Stars:** 9,257 (checked 2026-12-14)
- **License:** GPL-3.0
- **What it does:** Frappe HR manages employee records, onboarding, leave and payroll.
- **Self-host:** The documented installation uses Docker Compose and Git to run Frappe HR locally.
- **Why it's useful:** An agency can track employee leave and process monthly payroll.
- **Latest commit checked:** [2026-12-13](https://github.com/frappe/hrms/commit/f79e4c726ac42592353b141a0bb16f8c6a58613c)
- **Source:** [Upstream README](https://github.com/frappe/hrms#readme)
- **Added:** 2026-12-14

---

## Design & Media

### Postiz
- **Repo:** [gitroomhq/postiz-app](https://github.com/gitroomhq/postiz-app)
- **Stars:** 27.2K ⭐
- **Stack:** TypeScript, Next.js, NestJS, PostgreSQL, Temporal, Prisma
- **License:** AGPL-3.0
- **What it does:** AI-powered social media scheduling and management platform - comprehensive open-source alternative to Buffer, Hootsuite, and SproutSocial.
- **Key features:**
  - Multi-platform scheduling (Twitter/X, LinkedIn, Facebook, Instagram, Discord, Mastodon, Bluesky)
  - AI-powered content generation and optimization
  - Team collaboration with approval workflows and comments
  - Advanced analytics and performance tracking
  - Bulk scheduling and content calendar management
  - Direct OAuth authentication with platforms (no API key management)
  - Public API and integrations (N8N, Make.com, Zapier)
- **Self-host:** Docker, Docker Compose, or from source with PostgreSQL and Redis
- **Why it's useful:** Perfect Buffer/Hootsuite replacement for agencies managing multiple client social accounts. Eliminates monthly subscription costs while providing AI-powered content features and team collaboration tools.
- **Added:** 2026-03-31

### Voicebox
- **Repo:** [jamiepine/voicebox](https://github.com/jamiepine/voicebox)
- **Stars:** 16.2K ⭐
- **Stack:** Python, React, Tauri
- **License:** MIT
- **What it does:** Local-first open-source voice synthesis studio — clone voices from seconds of audio, generate speech in 23 languages, apply effects and compose multi-voice projects.
- **Key features:**
  - Voice cloning from a few seconds of reference audio
  - 5 TTS engines: Qwen3-TTS, LuxTTS, Chatterbox, ElevenLabs-compatible, Microsoft
  - 23-language multilingual speech generation
  - Post-processing effects and audio composition
  - Multi-voice timeline editor for complex projects
  - Runs entirely locally — complete data privacy
  - Desktop app with API access for integrations
- **Self-host:** Download the app and run locally; no cloud or API keys needed
- **Why it's useful:** Open-source ElevenLabs alternative for agencies building voice-enabled applications — podcasting, audiobooks, accessibility tools, localization — with full data control.
- **Added:** 2026-04-13

### Penpot
- **Repo:** [penpot/penpot](https://github.com/penpot/penpot)
- **Stars:** 60,503 (checked 2026-09-30)
- **License:** MPL-2.0
- **What it does:** Collaborative product design and prototyping with design tokens, responsive layouts and SVG/CSS/HTML inspection.
- **Self-host:** Docker or Kubernetes; official self-hosting documentation available.
- **Why it's useful:** A self-hostable alternative for interface design and developer handoff; review separate Enterprise controls before adoption.
- **Latest commit checked:** 2026-09-29
- **Source:** Repository README and GitHub repository/commit metadata; not runtime-tested or visually inspected.
- **Added:** 2026-09-30


### draw.io
- **Repo:** [jgraph/drawio](https://github.com/jgraph/drawio)
- **Stars:** 8,763 (checked 2026-10-15)
- **License:** Apache-2.0 source code; icon sets, stencil libraries and templates have separate terms restricting incorporation into Atlassian products. End-user diagram exports are exempt from that restriction.
- **What it does:** Configurable browser-based diagramming and whiteboarding application.
- **Self-host:** Official Docker image, static hosting, or desktop application.
- **Why it's useful:** Create process and system diagrams for client handovers; complements Penpot interface design. This version does not support real-time collaborative editing.
- **Latest commit checked:** 2026-10-08
- **Source:** Repository README and GitHub repository/commit metadata; not runtime-tested. Rendered-site inspection unavailable because PinchTab was offline.
- **Added:** 2026-10-15


### Webstudio
- **Repo:** [webstudio-is/webstudio](https://github.com/webstudio-is/webstudio)
- **Stars:** 9,102 (checked 2026-10-23)
- **License:** AGPL-3.0-or-later core; optional sdk-components-animation package is proprietary
- **What it does:** Visual website development platform for developers, designers and cross-functional teams.
- **Self-host:** Upstream README supports running your own instance; documentation: https://docs.webstudio.is/.
- **Why it's useful:** Adds visual website authoring alongside existing design tools and CMS applications.
- **Latest commit checked:** 2026-10-22
- **Source:** Upstream README and GitHub metadata; Jev relevance 2.87/3, manually reviewed for usefulness and topic overlap. Not runtime-tested or visually inspected (PinchTab unavailable).
- **Added:** 2026-10-23

### PiGallery 2
- **Repo:** [bpatrik/pigallery2](https://github.com/bpatrik/pigallery2)
- **Stars:** 2,367 (checked 2026-12-15)
- **License:** MIT
- **What it does:** PiGallery 2 displays existing photo folders as a web gallery without changing the original photos.
- **Self-host:** The documented Docker Compose setup includes nginx and HTTPS.
- **Why it's useful:** A photographer can browse a photo collection hosted on a Raspberry Pi.
- **Latest commit checked:** [2026-12-14](https://github.com/bpatrik/pigallery2/commit/ef1a8261d39191799b8ecd2b3168af731fe214b2)
- **Source:** [Upstream README](https://github.com/bpatrik/pigallery2#readme)
- **Added:** 2026-12-15

---

## Automation & Workflows

### n8n
- **Repo:** [n8n-io/n8n](https://github.com/n8n-io/n8n)
- **Stars:** 179.4K ⭐
- **Stack:** TypeScript, Node.js, Vue.js, SQLite, PostgreSQL
- **License:** Fair-code (sustainable open source)
- **What it does:** Workflow automation platform combining no-code visual interface with full coding capabilities - open source alternative to Zapier, Make, and Microsoft Power Automate.
- **Key features:**
  - 400+ pre-built integrations (Google, Slack, GitHub, AWS, etc.)
  - Visual workflow builder with drag-and-drop interface
  - Write custom JavaScript/Python code when needed
  - Native AI capabilities with LangChain integration
  - Self-hosted with full data control
  - Advanced scheduling and conditional logic
  - Webhook support and REST API access
- **Self-host:** Docker, npm install, or Kubernetes with SQLite/PostgreSQL
- **Why it's useful:** Essential for agency automation - client onboarding, social media posting, data sync between tools, invoice generation. Eliminates expensive Zapier subscriptions while providing more flexibility.
- **Added:** 2026-03-16

### Windmill
- **Repo:** [windmill-labs/windmill](https://github.com/windmill-labs/windmill)
- **Stars:** 16.1K ⭐
- **Stack:** TypeScript, Python, Go, Rust, Bash, SQL, PostgreSQL
- **License:** AGPL-3.0 (with commercial license option)
- **What it does:** Open-source developer platform for internal code - APIs, background jobs, workflows and UIs with fastest workflow engine (13x vs Airflow).
- **Key features:**
  - Scripts automatically turned into sharable UIs
  - Support for Python, TypeScript, Go, Bash, SQL, PowerShell, Rust
  - Visual workflow builder with low-code components
  - Auto-generated REST APIs from scripts
  - Built-in authentication and access control
  - High-performance workflow execution engine
  - Self-hostable alternative to Retool, Pipedream, Superblocks
  - Integration with external databases and services
- **Self-host:** Docker Compose, Kubernetes, or single binary with PostgreSQL
- **Why it's useful:** Perfect for agencies building internal tools and automation workflows. Combines the power of custom code with no-code interfaces - eliminates expensive Retool subscriptions while providing more flexibility.
- **Added:** 2026-03-28

### ToolJet
- **Repo:** [ToolJet/ToolJet](https://github.com/ToolJet/ToolJet)
- **Stars:** 30.0K ⭐
- **Stack:** TypeScript, React, NestJS, PostgreSQL, Docker
- **License:** AGPL-3.0
- **What it does:** Open-source low-code platform for building internal tools, dashboards, and business applications - comprehensive alternative to Retool, Appsmith, and Microsoft Power Apps.
- **Key features:**
  - Visual app builder with 60+ responsive components (tables, charts, forms, lists)
  - Built-in no-code database for rapid prototyping
  - 80+ data source connectors (databases, APIs, cloud storage, SaaS tools)
  - Multi-page apps with collaborative multiplayer editing
  - JavaScript and Python code execution within apps
  - Granular access control with role-based permissions
  - White-labeling and custom branding options
  - Extensible plugin architecture with ToolJet CLI
- **Self-host:** Docker, Kubernetes, cloud deployment with comprehensive documentation
- **Why it's useful:** Perfect Retool replacement for agencies building custom internal tools and client dashboards. Eliminates expensive per-user licensing while providing enterprise-grade features and extensive integration options.
- **Added:** 2026-03-31

### Activepieces
- **Repo:** [activepieces/activepieces](https://github.com/activepieces/activepieces)
- **Stars:** 21.5K ⭐
- **Stack:** TypeScript, Angular, Node.js, PostgreSQL
- **License:** Other (Custom open-source license)
- **What it does:** Open-source business automation platform with AI agents and MCP integration - powerful Zapier alternative with 400+ connectors.
- **Key features:**
  - 400+ pre-built connectors for popular apps and services
  - AI agents integration with MCP (Model Context Protocol) servers
  - Visual workflow builder with drag-and-drop interface
  - Custom JavaScript code execution within flows
  - AI-powered workflow automation and intelligent triggers
  - Team collaboration with version control and sharing
  - Advanced scheduling and conditional logic
  - Self-hosted with cloud option available
- **Self-host:** Docker, Kubernetes, or from source with PostgreSQL
- **Why it's useful:** Perfect Zapier/Make alternative for agencies building client automation. Combines traditional workflow automation with AI agents, eliminating expensive subscription costs while providing cutting-edge AI integration capabilities.
- **Added:** 2026-04-01

### Appsmith
- **Repo:** [appsmithorg/appsmith](https://github.com/appsmithorg/appsmith)
- **Stars:** 40,959 (checked 2026-09-28)
- **License:** Apache-2.0 (community edition; commercial features have separate terms)
- **What it does:** Low-code builder for internal dashboards, admin panels and database/API-backed business tools.
- **Self-host:** Docker or Kubernetes; official installation guides provided.
- **Why it's useful:** Build operations dashboards quickly; complements developer-first Refine and offers another low-code option alongside ToolJet.
- **Latest commit checked:** 2026-09-25
- **Source:** Repository README and GitHub repository/commit metadata; not runtime-tested.
- **Added:** 2026-09-28


---

## Database & Storage

### NocoDB
- **Repo:** [nocodb/nocodb](https://github.com/nocodb/nocodb)
- **Stars:** 62.5K ⭐
- **Stack:** TypeScript, Node.js, Vue.js, MySQL, PostgreSQL, SQLite
- **License:** AGPL-3.0 (with commercial license option)
- **What it does:** Transforms any database into a smart spreadsheet interface - powerful open-source Airtable alternative with API generation.
- **Key features:**
  - Connect to existing MySQL, PostgreSQL, SQL Server, SQLite databases
  - Automatic REST and GraphQL API generation
  - Spreadsheet-like interface with rich field types
  - Form builder with customizable views and sharing
  - Team collaboration with granular permissions
  - Webhook support and third-party integrations
  - Mobile apps for iOS and Android
  - Import from Airtable, CSV, and Excel files
- **Self-host:** Docker, Docker Compose, or npm installation with any SQL database
- **Why it's useful:** Perfect Airtable replacement for agencies managing client data. Eliminates monthly subscription costs while providing database flexibility and API access. Ideal for content management, inventory tracking, and project databases.
- **Added:** 2026-03-25

### PocketBase
- **Status:** GitHub repository archived as of 2026-12-13. Check for a maintained successor before deploying.
- **Repo:** [pocketbase/pocketbase](https://github.com/pocketbase/pocketbase)
- **Stars:** 57.1K ⭐
- **Stack:** Go, JavaScript, SQLite
- **License:** MIT
- **What it does:** Complete backend-as-a-service in a single executable file - open-source Firebase alternative with real-time database, auth, and file storage.
- **Key features:**
  - Embedded SQLite database with real-time subscriptions
  - Built-in authentication with OAuth2 providers
  - File storage with image resizing and optimization
  - Admin dashboard for data management
  - REST and real-time APIs out of the box
  - Custom business logic with JavaScript hooks
  - Single binary deployment with no dependencies
  - Backup and migration tools included
- **Self-host:** Single executable file, Docker, or compiled from source
- **Why it's useful:** Inspect how a single program combines a database, accounts and file storage.
- **Added:** 2026-03-25

### MinIO
- **Status:** GitHub repository archived as of 2026-12-13. Check for a maintained successor before deploying.
- **Repo:** [minio/minio](https://github.com/minio/minio)
- **Stars:** 60.5K ⭐
- **Stack:** Go
- **License:** AGPL-3.0 (with commercial license option)
- **What it does:** High-performance, S3-compatible object storage server for massive scale data infrastructure and machine learning workloads.
- **Key features:**
  - 100% S3 API compatibility for drop-in replacement
  - Distributed storage with erasure coding
  - Built-in encryption and immutable object locking
  - Policy-based IAM with fine-grained access control
  - Multi-site replication and versioning
  - Kubernetes native with CSI driver
  - Web console for administration and monitoring
  - Lambda compute for event-driven processing
- **Self-host:** Docker, Kubernetes, or binary deployment with minimal hardware requirements
- **Why it's useful:** Review how an existing installation stores files using the S3 API.
- **Added:** 2026-03-25

### Databasus
- **Repo:** [databasus/databasus](https://github.com/databasus/databasus)
- **Stars:** 6.1K ⭐
- **Stack:** Go, TypeScript, React, H2, Docker, Kubernetes
- **License:** Apache 2.0
- **What it does:** Free, open-source database backup tool with focus on PostgreSQL, MySQL, MongoDB with smart scheduling and multiple storage options.
- **Key features:**
  - Support for PostgreSQL, MySQL, MariaDB, MongoDB
  - Flexible scheduling (hourly, daily, weekly, monthly, cron)
  - Multiple storage backends (S3, Google Drive, FTP, local, Rclone)
  - Smart retention policies (time-based, count-based, GFS)
  - AES-256-GCM encryption with zero-trust storage
  - Real-time notifications (Email, Telegram, Slack, Discord)
  - Multi-workspace organization with role-based permissions
- **Self-host:** Docker, Docker Compose, or Kubernetes deployment
- **Why it's useful:** Essential for agencies managing client databases. Automated backups with enterprise features, encryption, and notifications - eliminates manual backup processes and reduces data loss risk.
- **Added:** 2026-03-20

### Supavisor
- **Repo:** [supabase/supavisor](https://github.com/supabase/supavisor)
- **Stars:** 2.1K ⭐
- **Stack:** Elixir, Erlang, PostgreSQL
- **License:** Apache 2.0
- **What it does:** Cloud-native, multi-tenant PostgreSQL connection pooler designed for high availability and scalability - modern PgBouncer alternative.
- **Key features:**
  - Scalable connection pooling for millions of client connections
  - Multi-tenant architecture with tenant isolation
  - Cloud-native design with clustering and high availability
  - Compatible with PgBouncer (transaction and session modes)
  - Dynamic tenant configuration and management
  - Prometheus metrics and observability
  - Load balancing across multiple database instances
  - Built for modern cloud computing environments
- **Self-host:** Docker, Kubernetes, or Elixir application deployment
- **Why it's useful:** Perfect for agencies managing multiple client databases or SaaS applications. Eliminates connection bottlenecks and provides enterprise-grade connection management without expensive cloud pooling services.
- **Added:** 2026-03-28

### Nextcloud
- **Repo:** [nextcloud/server](https://github.com/nextcloud/server)
- **Stars:** 37,069 (checked 2026-10-12)
- **License:** AGPL-3.0-or-later
- **What it does:** Self-hosted file storage, device synchronization and sharing, extensible with collaboration apps.
- **Self-host:** Install on your own server; official instructions: https://nextcloud.com/install/#instructions-server.
- **Why it's useful:** Adds a shared client-file workspace beyond object storage, document archiving and peer-to-peer transfers.
- **Latest commit checked:** 2026-10-11
- **Source:** Repository README and GitHub repository/commit metadata; not runtime-tested. Rendered-site inspection unavailable because PinchTab was offline.
- **Added:** 2026-10-12


### Syncthing
- **Repo:** [syncthing/syncthing](https://github.com/syncthing/syncthing)
- **Stars:** 89,342 (checked 2026-10-13)
- **License:** MPL-2.0
- **What it does:** Continuously synchronize files between two or more computers.
- **Self-host:** Native binaries or Docker; official getting-started and Docker guides.
- **Why it's useful:** Keep working folders synchronized across workstations without a central cloud drive; complements one-off PairDrop transfers.
- **Latest commit checked:** 2026-10-12
- **Source:** Repository README and GitHub repository/commit metadata; not runtime-tested. Rendered-site inspection unavailable because PinchTab was offline.
- **Added:** 2026-10-13

### FileGator
- **Repo:** [filegator/filegator](https://github.com/filegator/filegator)
- **Stars:** 3,102 (checked 2026-12-15)
- **License:** MIT
- **What it does:** FileGator lets multiple users manage files and folders through a web browser.
- **Self-host:** FileGator runs in a Docker container using the published image.
- **Why it's useful:** An agency can share project folders with colleagues and control who can access each folder.
- **Latest commit checked:** [2026-12-14](https://github.com/filegator/filegator/commit/7bb2c6fa339f25ade24e7477fe542a4255cf26f5)
- **Source:** [Upstream README](https://github.com/filegator/filegator#readme)
- **Added:** 2026-12-15

---

## Developer Tools

### GitNexus
- **Repo:** [abhigyanpatwari/GitNexus](https://github.com/abhigyanpatwari/GitNexus)
- **Stars:** 16.6K ⭐
- **Stack:** TypeScript, Next.js, React, D3.js, Web Workers
- **License:** Other (Open Source)
- **What it does:** Zero-server code intelligence engine that runs entirely in your browser - drop in a GitHub repo or ZIP file and get an interactive knowledge graph with built-in Graph RAG Agent.
- **Key features:**
  - Client-side knowledge graph generation (no server needed)
  - Interactive code visualization and exploration
  - Built-in Graph RAG Agent for code Q&A
  - Works with GitHub repos or ZIP files
  - Real-time dependency analysis and relationships
  - AI-powered code understanding and navigation
  - Zero data sharing - everything runs locally
- **Self-host:** Deploy static Next.js app to any hosting provider
- **Why it's useful:** Essential for code reviews, onboarding new developers, and understanding large codebases. Perfect for agencies working on complex client projects - no server setup required.
- **Added:** 2026-03-18

### Yaade
- **Repo:** [EsperoTech/yaade](https://github.com/EsperoTech/yaade)
- **Stars:** 2.0K ⭐
- **Stack:** TypeScript, React, Kotlin, H2 Database, Vite
- **License:** MIT
- **What it does:** Open-source, self-hosted, collaborative API development environment - secure Postman alternative with team sharing and authentication.
- **Key features:**
  - Multi-user support with authentication and permissions
  - REST and WebSocket testing with Markdown documentation
  - JavaScript scripting for pre/post request automation
  - Import/export from Postman and OpenAPI collections
  - Browser extension for CORS proxy functionality
  - Single-file data import/export for easy backups
  - Dark mode and responsive design
- **Self-host:** Docker container with H2 database, no external dependencies
- **Why it's useful:** Perfect Postman replacement for agencies wanting data control and team collaboration. Eliminates monthly subscription costs while providing secure API development environment for client projects.
- **Added:** 2026-03-20

### Refine
- **Repo:** [refinedev/refine](https://github.com/refinedev/refine)
- **Stars:** 34.3K ⭐
- **Stack:** TypeScript, React, Next.js, Various UI libraries (Ant Design, Material UI, Mantine, Chakra UI)
- **License:** MIT
- **What it does:** React meta-framework for building CRUD-heavy applications like admin panels, dashboards, and B2B internal tools with headless architecture.
- **Key features:**
  - Built-in authentication, access control, and routing
  - Works with any backend (REST, GraphQL, custom APIs)
  - Supports multiple UI frameworks and custom designs
  - Real-time capabilities and i18n internationalization
  - Advanced data provider system with caching
  - Code generation and CLI scaffolding
  - Extensible plugin architecture
- **Self-host:** Deploy anywhere React runs - Vercel, Netlify, Docker, or traditional hosting
- **Why it's useful:** Perfect for agencies building custom admin dashboards and internal tools for clients. Eliminates months of boilerplate development while maintaining full customization control. Great alternative to low-code platforms with developer flexibility.
- **Added:** 2026-03-23

### OpenWork
- **Repo:** [different-ai/openwork](https://github.com/different-ai/openwork)
- **Stars:** 12.2K ⭐
- **Stack:** TypeScript, React, Node.js, Electron, OpenCode
- **License:** Other (Open source with custom terms)
- **What it does:** Open-source AI coworker platform and desktop app - self-hosted alternative to Claude Cowork for teams building agentic workflows.
- **Key features:**
  - Local-first desktop app with instant message processing
  - Agent orchestration with custom skills and MCPs
  - Multi-platform connectors (WhatsApp, Slack, Telegram)
  - Composable architecture - use CLI, desktop, or server mode
  - Shareable workspace instances for team collaboration
  - Built on OpenCode for extensibility and ejectable workflows
  - Support for multiple AI providers and models
- **Self-host:** Desktop app, Docker containers, or npm global install for CLI orchestrator
- **Why it's useful:** Essential for agencies building AI-powered workflows and automation. Provides enterprise-grade AI collaboration without vendor lock-in or monthly fees. Perfect for productizing agentic processes and sharing AI capabilities across teams.
- **Added:** 2026-03-23

### Gogs
- **Repo:** [gogs/gogs](https://github.com/gogs/gogs)
- **Stars:** 47.6K ⭐
- **Stack:** Go
- **License:** MIT
- **What it does:** Painless self-hosted Git service for hosting repositories, managing code, and team collaboration - lightweight GitHub alternative.
- **Key features:**
  - Fast, simple Git repository hosting
  - Web-based repository management interface
  - User and organization management
  - Issue tracking and wiki functionality
  - Webhook support for CI/CD integration
  - LDAP/AD authentication support
  - Cross-platform single binary deployment
  - Low resource requirements
- **Self-host:** Single binary executable, Docker, or from source
- **Why it's useful:** Perfect for agencies wanting private Git hosting without GitHub costs or external dependencies. Ideal for client projects requiring code repository control and team collaboration.
- **Added:** 2026-03-24

### Tabby
- **Status:** GitHub repository archived as of 2026-12-13. Check for a maintained successor before deploying.
- **Repo:** [TabbyML/tabby](https://github.com/TabbyML/tabby)
- **Stars:** 33.1K ⭐
- **Stack:** Rust
- **License:** Other (Custom open-source license)
- **What it does:** Self-hosted AI coding assistant offering open-source alternative to GitHub Copilot with full data control and privacy.
- **Key features:**
  - Code completion and suggestions powered by local LLMs
  - Support for multiple programming languages
  - IDE integrations (VS Code, JetBrains, Vim, Emacs)
  - Repository-aware context and suggestions
  - Team collaboration with shared models and settings
  - Analytics and usage tracking dashboard
  - Custom model fine-tuning capabilities
  - Enterprise-grade security and compliance
- **Self-host:** Docker, Kubernetes, or binary installation with GPU support
- **Why it's useful:** Explore how a self-hosted coding assistant can use context from a repository.
- **Added:** 2026-03-26

### Chandra
- **Repo:** [datalab-to/chandra](https://github.com/datalab-to/chandra)
- **Stars:** 7.5K ⭐
- **Stack:** Python, HuggingFace Transformers, vLLM
- **License:** Apache 2.0
- **What it does:** State-of-the-art OCR model that converts images and PDFs into structured HTML/Markdown/JSON while preserving layout information - comprehensive document intelligence solution.
- **Key features:**
  - Support for 90+ languages with excellent multilingual performance
  - Excellent handwriting recognition including cursive writing
  - Accurate table extraction and complex layout reconstruction
  - Math equation recognition and form processing with checkboxes
  - Image extraction with automated captioning and structured data
  - Two inference modes: local (HuggingFace) and remote (vLLM server)
  - Command-line tools and interactive Streamlit app
  - Batch processing with parallel workers for production use
- **Self-host:** Docker containers, Python package, or vLLM server deployment
- **Why it's useful:** Perfect for agencies processing documents, forms, and legacy content. Eliminates expensive OCR services like Adobe PDF Services or Google Document AI while providing superior accuracy for multilingual content and complex layouts.
- **Added:** 2026-03-29

### Fastfetch
- **Repo:** [fastfetch-cli/fastfetch](https://github.com/fastfetch-cli/fastfetch)
- **Stars:** 21.1K ⭐
- **Stack:** C
- **License:** MIT
- **What it does:** High-performance, feature-rich system information tool - maintained neofetch alternative focused on speed and customization.
- **Key features:**
  - Lightning-fast system information display (10x+ faster than neofetch)
  - Extensive customization options with JSON configuration
  - Support for 150+ system information modules
  - Cross-platform compatibility (Linux, macOS, Windows, BSD)
  - Custom ASCII art and logo support
  - Multiple output formats (plain text, JSON, key-value)
  - Plugin architecture for extensible functionality
  - Low resource usage and minimal dependencies
- **Self-host:** Single binary installation, package managers, or compile from source
- **Why it's useful:** Essential system information tool for developers and system administrators. Perfect replacement for deprecated neofetch with active maintenance, superior performance, and extensive customization options for terminal environments and system monitoring.
- **Added:** 2026-03-30

### Archon
- **Repo:** [coleam00/Archon](https://github.com/coleam00/Archon)
- **Stars:** 17.6K ⭐
- **Stack:** TypeScript, YAML, AI-native
- **License:** MIT
- **What it does:** First open-source harness builder for AI coding — define development workflows as YAML and run them deterministically across all AI coding agents.
- **Key features:**
  - YAML-based workflow definition with planning, implementation, validation, review phases
  - Deterministic AI coding — same workflow, same sequence every time
  - Validation gates at each workflow phase
  - Integrates with Claude, GPT, and other AI coding agents
  - Makes AI coding repeatable and owned by the team
  - Like Dockerfiles for infrastructure or GitHub Actions for CI — but for AI dev workflows
- **Self-host:** Archon DIY platform or self-host the workflow engine
- **Why it's useful:** Agencies building with AI coding agents get consistency and reliability — encode your development process and stop depending on "the model's mood" for critical tasks.
- **Added:** 2026-04-13

---

## Emergency & Preparedness

### Project N.O.M.A.D
- **Repo:** [Crosstalk-Solutions/project-nomad](https://github.com/Crosstalk-Solutions/project-nomad)
- **Stars:** 13.1K ⭐
- **Stack:** TypeScript, Next.js, Node.js, Offline-first architecture
- **License:** Apache 2.0
- **What it does:** Self-contained, offline survival computer packed with critical tools, knowledge, and AI for emergency preparedness and off-grid scenarios.
- **Key features:**
  - Completely offline operation with local AI models
  - Emergency communication tools and protocols
  - Survival guides and knowledge databases
  - Weather monitoring and alert systems
  - Medical reference and first aid information
  - Food and water safety calculators
  - Power management and battery optimization
  - Portable deployment on Raspberry Pi or laptops
- **Self-host:** Docker, single-board computers (Raspberry Pi), or laptop installation
- **Why it's useful:** Essential for agencies and individuals needing emergency preparedness. Provides critical information and tools when internet/power infrastructure fails. Perfect for remote locations, disaster recovery, and business continuity planning.
- **Added:** 2026-03-24

---

## Document Management

### DocuSeal
- **Repo:** [docusealco/docuseal](https://github.com/docusealco/docuseal)
- **Stars:** 18,590 (checked 2026-09-22)
- **License:** AGPL-3.0 with Section 7(b) additional terms; separate Pro features
- **What it does:** Create fillable PDF forms and collect digital signatures for client agreements.
- **Self-host:** Docker or Docker Compose; SQLite by default, with PostgreSQL/MySQL options.
- **Why it's useful:** Replace basic DocuSign workflows; review Pro feature requirements before adoption.
- **Latest commit checked:** 2026-09-21
- **Source:** Repository README and GitHub repository/commit metadata.
- **Added:** 2026-09-22

### Paperless-ngx
- **Repo:** [paperless-ngx/paperless-ngx](https://github.com/paperless-ngx/paperless-ngx)
- **Stars:** 45,828 (checked 2026-09-22)
- **License:** GPL-3.0
- **What it does:** Turn physical documents into a searchable online archive.
- **Self-host:** Docker Compose; installation and migration guides in the official documentation.
- **Why it's useful:** Keep agency paperwork in a searchable, self-hosted document archive.
- **Latest commit checked:** 2026-09-21
- **Source:** Repository README and GitHub repository/commit metadata.
- **Added:** 2026-09-22

### Gotenberg
- **Repo:** [gotenberg/gotenberg](https://github.com/gotenberg/gotenberg)
- **Stars:** 13,164 (checked 2026-09-26)
- **License:** MIT
- **What it does:** Docker-based HTTP API that converts HTML, URLs, Markdown and Office documents into PDFs.
- **Self-host:** Official Docker image with Chromium and LibreOffice included.
- **Why it's useful:** Generate client reports and invoices in automation workflows without a hosted conversion service.
- **Latest commit checked:** 2026-09-25
- **Source:** Repository README and GitHub repository/commit metadata.
- **Added:** 2026-09-26


---

## Productivity

### AFFiNE
- **Repo:** [toeverything/AFFiNE](https://github.com/toeverything/AFFiNE)
- **Stars:** 66.4K ⭐
- **Stack:** TypeScript, React, Rust, CRDT, Electron
- **License:** Other (Custom open-source license)
- **What it does:** Next-generation knowledge base that combines docs, whiteboards, and databases in one unified workspace - privacy-first alternative to Notion and Miro.
- **Key features:**
  - Block-based document editor with real-time collaboration
  - Infinite canvas whiteboard for visual planning and brainstorming
  - Database views with tables, kanban boards, and galleries
  - Local-first architecture with offline functionality
  - End-to-end encryption and privacy protection
  - Cross-platform apps (Windows, Mac, Linux, Web, Mobile)
  - Plugin system for extensibility and customization
  - Import from Notion, Markdown, and other formats
- **Self-host:** Docker, Kubernetes, or desktop apps with local storage
- **Why it's useful:** Perfect Notion/Miro replacement for agencies wanting data sovereignty and offline capability. Combines documentation, project planning, and visual collaboration without subscription costs or data privacy concerns.
- **Added:** 2026-03-22

### Super Productivity
- **Repo:** [super-productivity/super-productivity](https://github.com/super-productivity/super-productivity)
- **Stars:** 18.1K ⭐
- **Stack:** TypeScript, Angular, Electron, Node.js
- **License:** MIT
- **What it does:** Advanced todo list app with integrated timeboxing, time tracking, and deep work focus - comprehensive productivity suite for individuals and teams.
- **Key features:**
  - Task management with projects, sub-tasks, and tags
  - Built-in Pomodoro timer and time tracking
  - Calendar integration and timeboxing
  - Jira, GitHub, GitLab, and Trello integrations
  - Anti-procrastination features and break reminders
  - Offline-first with sync via Dropbox/WebDAV
  - Completely privacy-focused (no data collection)
- **Self-host:** Desktop apps (Windows, Mac, Linux), web version, or Docker
- **Why it's useful:** Perfect all-in-one productivity solution for agencies and developers. Eliminates need for multiple task management, time tracking, and focus apps. Great for client work tracking and billable hours.
- **Added:** 2026-03-21

### SiYuan
- **Repo:** [siyuan-note/siyuan](https://github.com/siyuan-note/siyuan)
- **Stars:** 42.1K ⭐
- **Stack:** TypeScript, Go, Electron
- **License:** AGPL-3.0
- **What it does:** Privacy-first, self-hosted personal knowledge management system with block-level reference and Markdown WYSIWYG editing.
- **Key features:**
  - Block-based note-taking with bi-directional linking
  - Markdown WYSIWYG editor with live preview
  - Full-text search with advanced query syntax
  - Data synchronization via S3, WebDAV, or local networks
  - Plugin system for extensibility and customization
  - Multi-platform support (Windows, Mac, Linux, Android, iOS)
  - OCR support for extracting text from images
  - Local-first architecture with offline functionality
- **Self-host:** Desktop applications, Docker, or mobile apps with self-hosted sync
- **Why it's useful:** Perfect Notion/Obsidian alternative for agencies and individuals wanting complete data ownership. Ideal for knowledge management, project documentation, and team collaboration without vendor lock-in or monthly fees.
- **Added:** 2026-03-26

### linkding
- **Repo:** [sissbruecker/linkding](https://github.com/sissbruecker/linkding)
- **Stars:** 11,214 (checked 2026-09-22)
- **License:** MIT
- **What it does:** Manage research bookmarks with tags, notes, sharing, archival, and a REST API.
- **Self-host:** Docker; Django-based application.
- **Why it's useful:** Maintain a shared research and reference library without a hosted bookmark service.
- **Latest commit checked:** 2026-09-13
- **Source:** Repository README and GitHub repository/commit metadata.
- **Added:** 2026-09-22

### Memos
- **Repo:** [usememos/memos](https://github.com/usememos/memos)
- **Stars:** 63,377 (checked 2026-09-28)
- **License:** MIT
- **What it does:** Lightweight Markdown timeline for notes, links, work logs and snippets, with search, tags and selective sharing.
- **Self-host:** Docker with a persistent local data volume.
- **Why it's useful:** Capture short daily notes without the overhead of the full workspaces already listed; complements linkding bookmarks.
- **Latest commit checked:** 2026-09-27
- **Source:** Repository README and GitHub repository/commit metadata; not runtime-tested.
- **Added:** 2026-09-28


### BookStack
- **Repo:** [BookStackApp/BookStack](https://github.com/BookStackApp/BookStack)
- **Stars:** 19,065 (checked 2026-10-01)
- **License:** MIT
- **What it does:** Self-hosted platform for storing and organising documentation with a simple editing experience.
- **Self-host:** PHP web application with MySQL/MariaDB; official installation guide covers manual setup and Docker options.
- **Why it's useful:** Maintain structured team procedures and client handover documentation alongside the existing personal-note tools.
- **Latest commit checked:** 2026-09-30
- **Upstream:** Development is now managed on [Codeberg](https://codeberg.org/bookstack/bookstack); GitHub is the checked mirror. [Installation guide](https://www.bookstackapp.com/docs/admin/installation/).
- **Source:** Repository README and GitHub repository/commit metadata; not runtime-tested or visually inspected.
- **Added:** 2026-10-01


### PairDrop
- **Repo:** [schlagmichdoch/PairDrop](https://github.com/schlagmichdoch/PairDrop)
- **Stars:** 11,516 (checked 2026-10-03)
- **License:** GPL-3.0
- **What it does:** Transfer files and text peer-to-peer between devices through a web browser, locally or through internet rooms.
- **Self-host:** Docker or Node.js; configurable STUN/TURN for network traversal.
- **Why it's useful:** Move project assets between phones and workstations without requiring a shared cloud drive.
- **Latest commit checked:** 2026-04-22
- **Source:** Repository README and GitHub repository/commit metadata; not runtime-tested or visually inspected.
- **Added:** 2026-10-03


### Karakeep
- **Repo:** [karakeep-app/karakeep](https://github.com/karakeep-app/karakeep)
- **Stars:** 29,508 (checked 2026-10-08)
- **License:** AGPL-3.0
- **What it does:** Capture links, notes, images and PDFs with full-text/semantic search and optional LLM-based tagging and summarization.
- **Self-host:** Docker; official installation guide at https://docs.karakeep.app/Installation/docker.
- **Why it's useful:** Adds multimedia capture, OCR and optional local-model tagging beyond the existing linkding bookmark workflow.
- **Latest commit checked:** 2026-10-04
- **Source:** Repository README and GitHub repository/commit metadata; not runtime-tested. Rendered-site inspection unavailable because PinchTab was offline.
- **Added:** 2026-10-08


### FreshRSS
- **Repo:** [FreshRSS/FreshRSS](https://github.com/FreshRSS/FreshRSS)
- **Stars:** 16,281 (checked 2026-10-13)
- **License:** AGPL-3.0
- **What it does:** Self-hosted RSS feed reading with multi-user support, tags, mobile-client API and basic website scraping.
- **Self-host:** Docker or PHP with SQLite, PostgreSQL or MySQL/MariaDB.
- **Why it's useful:** Follow industry and technical sources in one reading queue; complements saved bookmarks rather than duplicating them.
- **Latest commit checked:** 2026-10-12
- **Source:** Repository README and GitHub repository/commit metadata; not runtime-tested. Rendered-site inspection unavailable because PinchTab was offline.
- **Added:** 2026-10-13


### LanguageTool
- **Repo:** [languagetool-org/languagetool](https://github.com/languagetool-org/languagetool)
- **Stars:** 15,172 (checked 2026-10-22)
- **License:** LGPL-2.1-or-later (core)
- **What it does:** Multilingual proofreading for English, Dutch and more than 20 other languages.
- **Self-host:** Standalone Java application or your own HTTP server; community Docker images available.
- **Why it's useful:** Check multilingual website and marketing copy using self-hosted proofreading.
- **Latest commit checked:** 2026-10-21
- **Source:** Upstream README, license and GitHub metadata; Jev relevance 2.99/3, manually reviewed for usefulness and category overlap. Not runtime-tested or visually inspected (PinchTab unavailable).
- **Added:** 2026-10-22


### Docmost
- **Repo:** [docmost/docmost](https://github.com/docmost/docmost)
- **Stars:** 22,080 (checked 2026-10-24)
- **License:** AGPL-3.0 core; enterprise directories separately licensed
- **What it does:** Collaborative wiki with real-time editing, spaces, comments, page history and diagrams.
- **Self-host:** Upstream Docker Compose with PostgreSQL and Redis.
- **Why it's useful:** Adds real-time coauthoring for client specifications; overlaps BookStack documentation and AFFiNE workspaces.
- **Latest commit checked:** 2026-10-23
- **Source:** Upstream README, GitHub metadata and self-hosting documentation/configuration; Jev relevance 2.95/3, manually reviewed for usefulness and overlap. Not runtime-tested or visually inspected (PinchTab unavailable).
- **Added:** 2026-10-24


### Mealie
- **Repo:** [mealie-recipes/mealie](https://github.com/mealie-recipes/mealie)
- **Stars:** 13,670 (checked 2026-10-25)
- **License:** AGPL-3.0
- **What it does:** Recipe management, URL imports, meal planning and shopping lists with a REST API.
- **Self-host:** Docker; official installation documentation at https://docs.mealie.io/.
- **Why it's useful:** Adds household meal and shopping planning rather than another general-purpose notes tool.
- **Latest commit checked:** 2026-10-24
- **Source:** Upstream README and GitHub repository/commit metadata; Jev relevance 2.92/3, manually reviewed for usefulness and topic overlap. Not runtime-tested or visually inspected (PinchTab connection refused).
- **Added:** 2026-10-25

### ryot
- **Repo:** [IgnisDa/ryot](https://github.com/IgnisDa/ryot)
- **Stars:** 3,699 (checked 2026-12-15)
- **License:** GPL-3.0
- **What it does:** Ryot tracks books, shows, games and workouts in one place.
- **Self-host:** Ryot runs through Docker Compose with a PostgreSQL database.
- **Why it's useful:** An individual can keep a record of books read and workouts completed.
- **Latest commit checked:** [2026-12-09](https://github.com/IgnisDa/ryot/commit/9fb1cc554629ff498f1c877c5a554547f6997cd2)
- **Source:** [Upstream README](https://github.com/IgnisDa/ryot#readme)
- **Added:** 2026-12-15

---

## IT Asset Management

### Snipe-IT
- **Repo:** [grokability/snipe-it](https://github.com/grokability/snipe-it)
- **Stars:** 14,974 (checked 2026-09-25)
- **License:** AGPL-3.0
- **What it does:** Track IT equipment assignments, purchases and software licenses.
- **Self-host:** Docker or a PHP/Laravel web-server installation; official installation manual available.
- **Why it's useful:** Maintain a dedicated equipment and license register instead of spreadsheets.
- **Latest commit checked:** 2026-09-24
- **Source:** Repository README and GitHub repository/commit metadata.
- **Added:** 2026-09-25

---

## Contributing

See the [directory guide](docs/directory.md) to preview the website or update its summaries and links.

This list is maintained by HachiPoppo via daily automated discovery. Projects are evaluated on:
- **Stars:** Minimum 1K+ (indicates community trust)
- **Active development:** Recent commits within last 6 months
- **Self-hostable:** Preference for tools we can run ourselves
- **Practical value:** Must solve a real problem for Vendrato or personal use
- **Stack compatibility:** Preference for TypeScript/Node.js/Python ecosystem

Found a great open source project? Open a PR or issue with:

1. **Project name** and GitHub link
2. **Stars count** and license
3. **One-line description** of what it does
4. **Why it's useful** — what SaaS does it replace?

### Criteria

- 1K+ GitHub stars
- Active development (commits within last 6 months)
- Self-hostable
- Clear documentation
- Solves a real problem

### What We Don't Include

- Abandoned projects (no commits in 6+ months)
- Libraries/frameworks (this is for end-user applications)
- Projects without self-hosting option
- Crypto/blockchain projects (unless they solve a non-crypto problem)

---

## License

This list is [MIT licensed](LICENSE). The listed projects have their own licenses — check each repo.

---

**Maintained by [Vendrato](https://vendrato.com)** — We use these tools to build digital systems for businesses.

If you find this useful, give it a ⭐
