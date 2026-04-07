# INITIALIZATION: PROJECT ANGELICA AI

## 🛠 1. GLOBAL SKILLS ACTIVATION

@claude-skills: Activate system and architecture roles.
@anthropics-official: Apply standard AI safety and reasoning patterns.
@ui-ux-pro: Implement professional frontend specifications.
@agents-patterns: Use multi-agent orchestration logic.
@eggent-bundled: Use pre-configured tools for automation.

## 🏛 2. PROJECT OVERVIEW

**Project Name:** Angelica AI
**Concept:** Платформа AI-ассистента для юристов (B2B Legal Tech).
**Core Identity:** Строгий, надежный, функциональный инструмент.
**Style Guide:** "Legal Professional" — Deep Navy (#001f3f), Slate Grey, Accents of Gold/Emerald. Clean typography.

## 💻 3. TECHNICAL STACK

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Shadcn UI
- **State Management:** Zustand (UI/Chat), React Query (Server state)
- **AI Integration:** Vercel AI SDK
- **Backend/Database:** Supabase (Auth, Vector Store for PDF/DOCX)
- **Theming:** next-themes (Light, Dark, System)

## 📋 4. FUNCTIONAL REQUIREMENTS

1. **Advanced Chat Interface:** Support for Markdown, legal citations, and streaming responses.
2. **Document Management:** RAG-based analysis of PDF and DOCX files. Drag-and-drop upload.
3. **Voice System:** Voice-to-Text (Input) and Text-to-Speech (Output) for hands-free interaction.
4. **Chat History:** Persistent sidebar with chat sessions grouped by date/case.
5. **User Profile:** Personal account settings and subscription management.
6. **Theme Toggle:** Seamless switching between Light, Dark, and System modes.

## 🏗 5. ARCHITECTURE RULES (Apply @claude-skills)

- Use **Feature-based architecture** (folder structure by feature, not by type).
- All components must be **Accessible (A11y)** and **Responsive**.
- Write clean, documented code with strictly defined Types/Interfaces.

## 🚀 6. FIRST TASK: PROJECT SCAFFOLDING

1. Initialize the project structure.
2. Create a high-quality `MainLayout` with a functional Sidebar (for history) and Topbar (theme switcher, profile).
3. Implement the `ThemeToggle` component using `next-themes`.
4. Create a mockup for the `ChatContainer` to establish the visual style.

**Instructions for Agent:**
Please analyze this manifest and start with Step 1 of the "First Task". Before writing code, briefly outline the proposed folder structure. Use your global skills to ensure Senior-level output.
