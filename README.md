# Imagify — AI Text-to-Image Generator (Frontend)

A frontend recreation of the Imagify AI Text-to-Image Generator web application built with React, Vite, Tailwind CSS, React Router, and Framer Motion.

## Features

- Responsive landing page with animated hero, steps, description, testimonials, and call-to-action sections
- Result page UI with prompt input, loading progress bar, download, and reset controls
- Pricing plans page with auth-aware buttons
- Login and Sign Up modal with scroll lock and mode toggle

## Getting Started

```bash
npm install
npm run dev
```

## Routes

| Route | Component | Description |
| --- | --- | --- |
| `/` | `Home` | Landing page with hero, steps, description, testimonials, and CTA |
| `/result` | `Result` | Prompt input, sample image preview, loading indicator, and download controls |
| `/buy` | `BuyCredit` | Pricing plans page displaying Basic, Advanced, and Business tiers |
| `*` | `Navigate` | Redirects unknown paths back to `/` |

## Scripts

- `npm run dev` — Start Vite development server
- `npm run build` — Create production build
- `npm run lint` — Run Oxlint checks
- `npm run preview` — Preview production build locally

## Commit Convention

All commits in this repository follow the format:

```text
Muhammad Usman BSE241014: <meaningful message>
```
