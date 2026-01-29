# Component Registry & CLI

A reusable section-based component registry and CLI tool for Next.js applications.

## Features
- **5+ Section Components**: Hero, About, Contact, Booking, Footer.
- **Multiple Variants**: Each section comes with 2-3 distinct design variants.
- **CLI Tool**: Easily install components into your project with `npx`.
- **Theme Support**: Built with Tailwind CSS and fully themable.
- **TypeScript**: Strictly typed components.

## Getting Started

### 1. Prerequisites
- A React or Next.js project.
- Tailwind CSS configured.

### 2. Initialization
Run the init command to set up the necessary utilities (`lib/utils.ts`) and install core dependencies (`clsx`, `tailwind-merge`, `cva`).

```bash
# From the root of this repo (if linked)
ui-registry init

# Or via npx if published (simulated)
npx ui-registry init
```

### 3. Adding Components
You can add specific components or all of them.

```bash
# Add a specific component (e.g., Hero section)
ui-registry add hero

# Add multiple components
ui-registry add about contact footer

# Add all available components
ui-registry add all

# Interactive mode
ui-registry add
```

## detailed Component Documentation

### Hero Section
- **Variants**: `centered`, `split`, `full`
- **Props**: `title`, `subtitle`, `image`, `actions`

### About Section
- **Variants**: `text`, `image`, `values`
- **Props**: `title`, `description`, `features`

### Contact Section
- **Variants**: `simple`, `info`, `cta`
- **Deps**: `react-hook-form`, `zod`

### Booking Section
- **Variants**: `minimal`, `detailed`, `date`
- **Deps**: `date-fns`

### Footer Section
- **Variants**: `simple`, `columns`, `newsletter`

## Development

### Monorepo Structure
- `packages/registry`: Source of truth for all components.
- `packages/cli`: The Node.js CLI tool.
- `playground`: A Next.js app to preview and test components.

### Running the Playground
```bash
cd playground
npm run dev
```
Visit `http://localhost:3000` to see the components in action.

## Design Decisions
- **Headless + Tailwind**: Used standard Headless UI patterns (via HTML/React state) with Tailwind for maximum customizability.
- **CLI Architecture**: The CLI effectively "copies" code into your project, giving you full ownership of the component source, similar to shadcn/ui.
- **Registry Pattern**: Logic is decoupled from the CLI. The CLI reads a `registry.json` manifest to know what files to fetch.

