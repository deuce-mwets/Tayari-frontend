# Tayari Rides Limited — Frontend

Next.js 14 (App Router) + TypeScript + Tailwind CSS frontend for the Tayari
Rides Limited public site.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Runs at `http://localhost:3000`. If `NEXT_PUBLIC_API_URL` is unreachable
(e.g. your backend isn't running yet), every section falls back to the mock
data in `lib/mock-data.ts` so the page still renders fully.

## Structure

```
app/
  layout.tsx        Root layout — fonts (Sora / Work Sans / IBM Plex Mono), metadata
  page.tsx           Server component — fetches data, composes all sections
  globals.css        Design tokens (CSS variables) + shared utility classes
components/
  Header.tsx         Nav bar
  Hero.tsx            Hero + OdometerPanel
  OdometerPanel.tsx   Animated count-up stats (client component)
  About.tsx           Mission/vision/values + stat cards
  HowItWorks.tsx      4-step "road" timeline
  MotoGrid.tsx        Search + brand filter over motorcycle data (client component)
  MotoCard.tsx        Individual motorcycle card
  Requirements.tsx    Loan requirement cards
  Testimonials.tsx    Auto-advancing testimonial slider (client component)
  Contact.tsx         Contact info + form wired to submitContactForm()
  Footer.tsx
  ScrollReveal.tsx    Mounts the IntersectionObserver for .reveal animations
lib/
  api.ts              Fetch functions, each with a mock-data fallback
  mock-data.ts         Fallback data used when the API is unreachable
types/
  index.ts            Shared TypeScript interfaces
```

## API contract expected from the backend

The frontend expects these endpoints under `NEXT_PUBLIC_API_URL`:

| Endpoint            | Method | Returns                          |
|----------------------|--------|-----------------------------------|
| `/motorcycles/`      | GET    | `Motorcycle[]`                    |
| `/testimonials/`     | GET    | `Testimonial[]`                   |
| `/stats/`            | GET    | `CompanyStats`                    |
| `/contact/`          | POST   | 200 on success, body: `ContactFormPayload` |

See `types/index.ts` for exact field shapes. Field names are camelCase on
the frontend — if your Django serializers return snake_case, either alias
them in the serializer or add a small mapping step in `lib/api.ts`.

## Design tokens

| Token          | Value      | Use                          |
|----------------|-----------|-------------------------------|
| `--purple`     | `#4E1F8F`  | Primary                       |
| `--purple-deep`| `#34145F`  | Headers, dark sections        |
| `--lilac`      | `#C9B6EA`  | Secondary accents             |
| `--gold`       | `#F4B400`  | CTA/accent (per brief)        |
| `--ink`        | `#1D1730`  | Body text                     |
| `--cloud`      | `#F6F5FA`  | Light gray sections           |

Fonts: **Sora** (display/headings), **Work Sans** (body), **IBM Plex Mono**
(all money figures and stats).

## Next steps

- Wire `MotoGrid`'s "Apply for this Bike" button to pre-fill the motorcycle
  field in the KYC application wizard once it's built.
- Add real motorcycle photos (replace the SVG placeholder in `MotoCard.tsx`).
- Connect `Contact.tsx`'s WhatsApp link to your real business number.
