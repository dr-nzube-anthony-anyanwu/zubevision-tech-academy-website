# ZubeVision Tech Academy Frontend

This is the Next.js frontend for the ZubeVision Tech Academy website.

The site is built as a multi-page academy website with a horizontal navigation menu, branded logo placement, program pages, project highlights, FAQ, contact page, and chatbot widget integration.

## Run Locally

Install dependencies if needed:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Open:

```text
http://localhost:3006
```

The frontend intentionally runs on port `3006` because port `3000` is used by another project.

## Scripts

```bash
npm run dev
```

Starts the local development server on `http://localhost:3006`.

```bash
npm run build
```

Builds the production version and checks that all routes compile.

```bash
npm start
```

Starts the production server on port `3006` after a successful build.

## Pages

- `/` - Home
- `/about` - About us
- `/courses` - Courses
- `/projects` - Projects
- `/faq` - FAQ
- `/contact` - Contact / WhatsApp guidance

## Chatbot Widget

The chatbot widget is loaded globally in `app/layout.tsx`:

```tsx
<Script
  src="http://localhost:3003/chat-widget.js"
  data-client-id="zubevision"
  data-widget-url="http://localhost:3003/widget"
  data-color="#0f172a"
  strategy="afterInteractive"
/>
```

The widget service should be running on port `3003`.

For online deployment, set these environment variables in Vercel, Netlify, or your chosen host:

```text
NEXT_PUBLIC_CHAT_WIDGET_SRC=https://your-chatbot-domain.com/chat-widget.js
NEXT_PUBLIC_CHAT_WIDGET_URL=https://your-chatbot-domain.com/widget
NEXT_PUBLIC_CHAT_CLIENT_ID=zubevision
NEXT_PUBLIC_CHAT_WIDGET_COLOR=#0f172a
NEXT_PUBLIC_WHATSAPP_NUMBER=234XXXXXXXXXX
```

If the chatbot is not deployed publicly yet, the local defaults still work during development.

## Troubleshooting

If Next.js reports a stale `Module not found` error for a component that exists, stop the dev server and clear the cache:

```powershell
Ctrl + C
Remove-Item -Recurse -Force .next
npm run dev
```

If port `3006` is already in use, stop the existing process before running the frontend from your terminal.

## Implementation Notes

See `IMPLEMENTATION.md` for the full implementation history, design decisions, fixes, and file structure.
