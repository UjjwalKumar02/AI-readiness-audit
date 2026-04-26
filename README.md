## AI Readiness Audit

A tool that analyzes any website URL and generates an AI Readiness Score out of 100 along with key improvement insights.

### Links:

- [Live-link](https://ai-readiness-audit-azure.vercel.app/)
- [Notion-doc](https://apricot-blackberry-759.notion.site/How-would-I-explain-AI-Readiness-Audit-to-a-technical-founder-34ef5a955d1e809490e2f94f29a3f2f9)

### Tech Stack:

- **Framework :** Next.js
- **HTML Parsing :** Cheerio
- **LLM Model :** Google Gemini API
- **Deployment :** Vercel

### Setup:

1. Clone repo:

```
git clone <repo-url>
```

2. Install Packages:

```
cd ai-readiness-audit
npm install
```

3. Create `.env` file and Add environment variable:

```
GEMINI_API_KEY=<your_key_here>
```

4. Run app:

```
npm run dev
```

### Folder Structure:

```
|
|-app/
| |-page.tsx        # Frontend UI
| |
| |-api/
| | |-audit/
| |   |-route.ts    # API endpoint
| |
|
|-lib/
| |-gemini.ts       # Gemini Client
```
