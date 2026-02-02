# OpenClaw для нормисов - Interactive Course Website

Interactive web-based course platform for teaching complete beginners how to set up an AI assistant on a server.

## Project Overview

This is a Next.js-based interactive course website built with **Test-Driven Development (TDD)** principles and the **5-Layer Defense** methodology.

### Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **State Management**: Zustand
- **Markdown Processing**: Remark + Rehype
- **Testing**: Vitest (unit) + Playwright (E2E)

## Getting Started

### Prerequisites

- Node.js 18+ (currently using v22.19.0)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Install Playwright browsers (for E2E tests)
npx playwright install chromium
```

### Development

```bash
# Start development server
npm run dev

# Run unit tests in watch mode
npm run test

# Run unit tests with UI
npm run test:ui

# Run E2E tests
npm run test:e2e

# Run E2E tests with UI
npm run test:e2e:ui

# Lint code
npm run lint

# Build for production
npm run build
```

## Project Structure

```
website/
├── app/                    # Next.js App Router pages
├── components/             # React components
│   ├── VideoPlaceholder/   # Video placeholder component
│   ├── CodeBlock/          # Code block with copy button
│   ├── Checklist/          # Interactive checklist
│   └── Navigation/         # Course navigation
├── lib/
│   ├── markdown/           # Markdown parsing utilities
│   └── store/              # Zustand state management
├── tests/
│   ├── unit/               # Vitest unit tests
│   ├── e2e/                # Playwright E2E tests
│   └── setup.ts            # Test setup file
├── public/
│   └── videos/             # Video files (placeholders)
└── content/                # Course markdown files (symlinked from parent)
```

## Development Workflow (TDD)

This project follows strict TDD principles:

1. **Write failing tests first**
2. **Implement minimal code to pass**
3. **Refactor with safety net**
4. **Repeat**

### 5-Layer Defense

1. ✅ **Tests as preconditions** - Write tests before features
2. 🔒 **Branch protection** - Main branch is protected
3. 🚦 **PR blocks bad code** - CI/CD runs on every PR
4. 🤖 **AI reviews AI** - Automated code review
5. 🛡️ **Local safety net** - Pre-push validation

## Course Content

The course consists of 4 modules with 18 lessons total:

1. **Module 1: Renting a Server** (3 lessons)
2. **Module 2: Learning Terminal** (4 lessons)
3. **Module 3: GitHub & Tokens** (4 lessons)
4. **Module 4: OpenClaw Setup** (7 lessons)

## Key Features

### Must Have (Implemented/Planned)
- [ ] Markdown content rendering
- [ ] Video placeholders with metadata
- [ ] Code block copy functionality
- [ ] Lesson navigation
- [ ] Interactive checklists with localStorage
- [ ] Responsive design

### Nice to Have
- [ ] Course progress bar
- [ ] Transition animations
- [ ] Content search
- [ ] Dark/light theme toggle

### Future
- [ ] Lesson comments
- [ ] Real video embedding
- [ ] Completion certificate

## Design System

### Color Scheme (Dark Theme)
```css
Background:     #0a0a0a (almost black)
Surface:        #141414 (cards)
Border:         #262626 (borders)
Text primary:   #fafafa (white)
Text secondary: #a1a1a1 (gray)
Accent:         #22c55e (green, for progress)
Code bg:        #1e1e1e (code blocks)
```

### Typography
- **Headings**: Inter or similar sans-serif
- **Body**: System font stack
- **Code**: JetBrains Mono or Fira Code

## Testing

### Unit Tests (Vitest)

```bash
# Run tests
npm run test

# Run with UI
npm run test:ui
```

Unit tests are located in `tests/unit/` and test individual components and utilities.

### E2E Tests (Playwright)

```bash
# Run E2E tests
npm run test:e2e

# Run with UI
npm run test:e2e:ui
```

E2E tests are located in `tests/e2e/` and test full user workflows.

## Contributing

This project follows TDD methodology:

1. **Never** write implementation before tests
2. **Always** ensure tests pass before committing
3. **Never** push directly to main
4. **Always** create PRs for review

## Deployment

The site is designed to deploy easily to:
- Vercel (recommended)
- Netlify
- Any static hosting

```bash
# Build for production
npm run build

# Start production server
npm run start
```

## License

Private project - УМРлаб

## References

- [Agent Brief](../AGENT-BRIEF.md) - Full project requirements
- [Course Content](../) - Markdown source files
- [Next.js Documentation](https://nextjs.org/docs)
- [Vitest Documentation](https://vitest.dev/)
- [Playwright Documentation](https://playwright.dev/)
