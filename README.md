# KARTAR AI — phone-friendly starter project

A premium, responsive AI assistant interface with:
- Real AI answers through the OpenAI Responses API
- General chat, study, coding, writing and translation modes
- Optional web search tool
- Chat history saved in the browser
- Copy answers, clear chat, dark/light theme
- Mobile-first layout

## Important architecture

GitHub Pages can host the **frontend** only. It cannot run a private server or safely store an API key.
The `backend` folder is a separate Node.js service. Deploy it to a server host such as Render, then connect the frontend to its URL.

**Never paste your OpenAI API key into `frontend/app.js`, GitHub, or any public file.**
OpenAI API usage is billed separately from a ChatGPT subscription and may incur charges.

## Part 1 — Create the AI backend (phone-friendly)

1. Sign in to GitHub and create a public repository, for example `kartar-ai-backend`.
2. Upload the contents of the `backend` folder to the repository root (not the folder itself).
3. Open Render and sign in using GitHub: https://render.com/
4. Choose **New → Web Service**, then connect `kartar-ai-backend`.
5. Use:
   - Runtime: Node
   - Build command: `npm install`
   - Start command: `npm start`
   - Instance: Free (if available; free services may sleep when inactive)
6. In the Render service, open **Environment** and add:
   - Key: `OPENAI_API_KEY`
   - Value: your secret API key
   - Key: `OPENAI_MODEL`
   - Value: `gpt-6.2-astra`
7. Save and deploy. Copy your service URL, for example `https://your-service.onrender.com`.

Create an API key only through the official OpenAI platform:
https://platform.openai.com/api-keys

## Part 2 — Connect the frontend

1. Open `frontend/app.js` in Acode.
2. Find the line:
   `const API_BASE_URL = "https://YOUR-BACKEND-NAME.onrender.com";`
3. Replace the example URL with your actual Render service URL. Keep `https://`.
4. Save the file.

## Part 3 — Publish the website on GitHub Pages

1. Create a GitHub repository named `kartar-ai`.
2. Upload **all files inside the `frontend` folder** to the repository root.
3. Open repository **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish. Your website URL will look like:
   `https://YOUR-GITHUB-USERNAME.github.io/kartar-ai/`

## Test

- Open your GitHub Pages link.
- Send a simple question.
- If the backend is waking up, the first request may take a little while.
- If you see “Could not reach the AI server”, check the Render service URL in `frontend/app.js`.
- If you see an API configuration error, check the Render Environment variable names and values.

## Included folders

- `frontend/` — upload these files to your GitHub Pages repository.
- `backend/` — upload these files to a separate GitHub repository and deploy as a Render Web Service.

## Notes

- Chat history is stored only in that browser's local storage. It is not synced across devices or accounts.
- The backend has basic rate limiting and a request-size limit, but this starter is not a complete production security system. Before sharing widely, add authentication, stricter origin allowlisting, usage limits and monitoring.
- Do not share your API key with anyone. If it is exposed, revoke it and create a new one.
