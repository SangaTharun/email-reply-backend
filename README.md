# Gmail AI Reply Assistant

**Draft replies directly in Gmail with Google Gemini, Java 21 and Spring Boot.**

[View repository](https://github.com/SangaTharun/email-reply-backend) · [Download project ZIP](https://github.com/SangaTharun/email-reply-backend/archive/refs/heads/main.zip) · [Chrome extension files](https://github.com/SangaTharun/email-reply-backend/tree/main/chrome-extension) · [Report a bug](https://github.com/SangaTharun/email-reply-backend/issues)

Open a message in [Gmail](https://mail.google.com/), choose **Reply → AI Reply**, and a suggested response appears in the reply box. Edit the draft or discard it. Only you can send it.

![Gmail reply box showing the blue AI Reply button immediately beside Send](docs/images/gmail-ai-reply.webp)

*The extension adds AI Reply beside Gmail’s Send button. AI Reply creates a draft. Send delivers it.*

> **Before you start**  
> This repository includes the backend and Chrome extension. You will run your own backend and use your own Gemini API key. Email text goes to Google Gemini even when the backend runs locally. Use a fictional message for your first test.

## Start here

| Your goal | Follow these steps in order |
|---|---|
| Try it on your computer | [Download](#download-the-project) → [Get a key](#get-a-gemini-api-key) → [Configure](#configure-the-backend) → [Run locally](#run-locally) → [Test the API](#test-the-api) |
| Keep the API online without running Java locally | [Download](#download-the-project) → [Get a key](#get-a-gemini-api-key) → [Configure](#configure-the-backend) → [Deploy on Render](#deploy-on-render) → [Test the API](#test-the-api) |
| Your backend already works | [Connect the extension](#connect-the-extension) → [Install in Chrome](#install-in-chrome) → [Try your first reply](#try-your-first-reply) |

**Recommended for a first run** — Choose the local route. You can skip Render entirely.

## Table of contents

1. [Overview and features](#overview-and-features)
2. [How it works](#how-it-works)
3. [Prerequisites](#prerequisites)
4. [Download the project](#download-the-project)
5. [Project structure](#project-structure)
6. [Get a Gemini API key](#get-a-gemini-api-key)
7. [Configure the backend](#configure-the-backend)
8. [Run locally](#run-locally)
9. [Deploy on Render](#deploy-on-render)
10. [Test the API](#test-the-api)
11. [Connect the extension](#connect-the-extension)
12. [Install in Chrome](#install-in-chrome)
13. [Try your first reply](#try-your-first-reply)
14. [Troubleshooting](#troubleshooting)
15. [Security and privacy](#security-and-privacy)
16. [Developer resources](#developer-resources)
17. [Contributing and license](#contributing-and-license)

---

## Overview and features

**Gmail AI Reply Assistant** helps you draft email replies using **Google Gemini AI**. A custom Chrome extension adds an **AI Reply** button inside Gmail. When clicked, the extension sends the email text to a **Spring Boot REST API**, which calls Gemini and returns a suggested reply. The extension inserts the result into Gmail's compose box for your review.

- Gmail **AI Reply** button next to the compose controls.
- Java / Spring Boot backend with a REST endpoint.
- Google Gemini AI integration.
- The API accepts a `tone` field. The extension requests a professional reply.
- Backend access token through the `X-API-Key` header.
- Basic in-memory request rate limiting.
- Docker-based deployment to Render.
- Extension settings page for storing the backend access token locally.

## How it works

```mermaid
sequenceDiagram
    participant G as Gmail
    participant C as Chrome extension
    participant B as Spring Boot API
    participant A as Google Gemini
    G->>C: Click AI Reply
    C->>B: POST email text and tone with X-API-Key
    B->>B: Check token and rate limit
    B->>A: Send prompt with backend Gemini key
    A-->>B: Generated response
    B-->>C: Plain text
    C-->>G: Insert editable draft
```

### Technology stack

| Layer | Technology | Purpose |
|---|---|---|
| Backend | Java 21, Spring Boot, Maven | REST API and application logic |
| AI | Google Gemini API | Generate email drafts |
| Browser | Chrome Extension Manifest V3 | Integrate with Gmail |
| Frontend | JavaScript, HTML, CSS | Button and settings page |
| Security | `X-API-Key`, basic rate limit | Restrict access and limit requests |
| Container | Docker | Package the backend |
| Hosting | Render | Host the backend online |
| Testing | Postman / curl | Verify HTTP requests |
| Version control | Git + GitHub | Manage source code |

## Prerequisites

| Tool or account | When you need it |
|---|---|
| [Google Chrome](https://www.google.com/chrome/) and [Gmail](https://mail.google.com/) | To use the extension |
| [Google AI Studio](https://aistudio.google.com/apikey) | To create a Gemini API key for either route |
| [JDK 21](https://adoptium.net/temurin/releases/?version=21) | To run Spring Boot locally |
| [Git](https://git-scm.com/downloads) | To clone the project. ZIP download also works. |
| [IntelliJ IDEA](https://www.jetbrains.com/idea/) | Optional Java editor and launch method |
| [Postman](https://www.postman.com/downloads/) | Optional API testing tool. Terminal examples are included. |
| [Render](https://dashboard.render.com/) | Only for online deployment |

The [Maven Wrapper](https://github.com/SangaTharun/email-reply-backend/blob/main/mvnw) is included. It downloads Maven on first use. Render can build the supplied Dockerfile without Docker Desktop on your computer.

## Download the project

### Option A — Clone with Git

```bash
git clone https://github.com/SangaTharun/email-reply-backend.git
cd email-reply-backend
```

### Option B — Download without Git

1. [Download the complete project ZIP](https://github.com/SangaTharun/email-reply-backend/archive/refs/heads/main.zip).
2. Extract it to a permanent folder.
3. Open the folder containing `pom.xml`, `Dockerfile` and `chrome-extension`.

Both methods include the extension. You don't need to upload files or push a commit to try the project.

## Project structure

### Chrome extension

[Open the extension folder on GitHub](https://github.com/SangaTharun/email-reply-backend/tree/main/chrome-extension)

| File | Purpose |
|---|---|
| [`manifest.json`](https://github.com/SangaTharun/email-reply-backend/blob/main/chrome-extension/manifest.json) | Chrome permissions, scripts and settings |
| [`content.js`](https://github.com/SangaTharun/email-reply-backend/blob/main/chrome-extension/content.js) | Gmail AI Reply button |
| [`background.js`](https://github.com/SangaTharun/email-reply-backend/blob/main/chrome-extension/background.js) | Authenticated API request |
| [`options.html`](https://github.com/SangaTharun/email-reply-backend/blob/main/chrome-extension/options.html) | Settings interface |
| [`options.js`](https://github.com/SangaTharun/email-reply-backend/blob/main/chrome-extension/options.js) | Save local access token |

### Spring Boot backend

| File | Purpose |
|---|---|
| [pom.xml](https://github.com/SangaTharun/email-reply-backend/blob/main/pom.xml) | Java version and Maven dependencies |
| [Dockerfile](https://github.com/SangaTharun/email-reply-backend/blob/main/Dockerfile) | Build and run the application on Render |
| [application.properties](https://github.com/SangaTharun/email-reply-backend/blob/main/src/main/resources/application.properties) | Read environment variables |
| [EmailReplyApplication.java](https://github.com/SangaTharun/email-reply-backend/blob/main/src/main/java/com/email/email_reply/EmailReplyApplication.java) | Start the Spring Boot server |
| [EmailGeneratorController.java](https://github.com/SangaTharun/email-reply-backend/blob/main/src/main/java/com/email/email_reply/app/EmailGeneratorController.java) | Handle POST requests |
| [EmailRequest.java](https://github.com/SangaTharun/email-reply-backend/blob/main/src/main/java/com/email/email_reply/app/EmailRequest.java) | Define email content and tone |
| [ApiSecurityFilter.java](https://github.com/SangaTharun/email-reply-backend/blob/main/src/main/java/com/email/email_reply/app/ApiSecurityFilter.java) | Check the token and enforce the request limit |
| [EmailGeneratorService.java](https://github.com/SangaTharun/email-reply-backend/blob/main/src/main/java/com/email/email_reply/app/EmailGeneratorService.java) | Build the prompt and call Gemini |

## Get a Gemini API key

1. Visit [Google AI Studio — API keys](https://aistudio.google.com/apikey).
2. Sign in and create an API key for a project that supports the Gemini API.
3. Copy it to a secure location.
4. **Do not put the key directly in Java source code, `application.properties`, the extension, or GitHub.**

API access, quotas, model availability, and billing rules can change. Consult the current [Gemini API documentation](https://ai.google.dev/gemini-api/docs).

## Configure the backend

### Keep the two credentials separate

| Variable | How to get the value | Where to use it |
|---|---|---|
| `GEMINI_API_KEY` | Create a key in [Google AI Studio](https://aistudio.google.com/apikey). | Backend only |
| `GEMINI_API_URL` | Copy the complete model URL below, including `:generateContent`. | Backend only |
| `APP_SECURITY_TOKEN` | Generate a random 64-character string of letters and digits in a password manager. The minimum length is 32 characters. | Backend, API test and Chrome settings |

```text
https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent
```

Check [model availability](https://ai.google.dev/gemini-api/docs/models) and [pricing](https://ai.google.dev/gemini-api/docs/pricing) for your project. If you choose another model, replace only `gemini-3.5-flash-lite` with an ID that supports [generateContent](https://ai.google.dev/api/generate-content).

[application.properties](https://github.com/SangaTharun/email-reply-backend/blob/main/src/main/resources/application.properties) already reads the three settings. Leave `PORT` unset to use `8080` locally or let Render supply it. Keep secrets out of source files, Git, shared API collections, and screenshots.

### Generate a backend token on Windows

Open PowerShell and run this once in a private window. Save the 64-character result in a password manager. You will use the same value in Spring Boot, Postman and Chrome.

```powershell
$bytes = New-Object byte[] 32
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
try {
    $rng.GetBytes($bytes)
    [BitConverter]::ToString($bytes).Replace("-", "")
} finally {
    $rng.Dispose()
}
```

On macOS or Linux, you can use `openssl rand -hex 32` or a password manager.

### Check the Spring configuration

These mappings already exist in the project. Leave them intact and supply the values through your chosen launch method.

```properties
spring.application.name=email-reply
server.port=${PORT:8080}
gemini.api.url=${GEMINI_API_URL}
gemini.api.key=${GEMINI_API_KEY}
app.security.token=${APP_SECURITY_TOKEN}
```

**Choose one route** — [Run locally](#run-locally) or [Deploy on Render](#deploy-on-render).

## Run locally

From the project folder, run `java -version` and confirm Java 21. Pick **one** of the following methods. Running two copies can cause a port conflict.

### Option A — IntelliJ IDEA

1. Open the folder containing `pom.xml` and choose JDK 21 as the project SDK. Wait for the Maven import.
2. Open [EmailReplyApplication.java](https://github.com/SangaTharun/email-reply-backend/blob/main/src/main/java/com/email/email_reply/EmailReplyApplication.java). Create a run configuration for its `main` method, or select the existing one under **Run → Edit Configurations**.
3. Add the three settings from [the configuration section](#configure-the-backend) under **Environment variables**. Keep the configuration private. Save and run it once.

4. Wait for `Started EmailReplyApplication` in the Run window. Keep it running and [test the API](#test-the-api). IntelliJ run settings apply to that launch only.

### Option B — Windows PowerShell

Enter the Gemini key first and your saved backend token second. Both prompts hide what you type. Run everything in the same window.

```powershell
& {
    $env:GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent"
    $key = Read-Host "Gemini API key" -AsSecureString
    $env:GEMINI_API_KEY = [System.Net.NetworkCredential]::new("", $key).Password
    $token = Read-Host "Backend token" -AsSecureString
    $env:APP_SECURITY_TOKEN = [System.Net.NetworkCredential]::new("", $token).Password
    .\mvnw.cmd spring-boot:run
}
```

### Option C — macOS or Linux with Bash

Run `bash` first if you use another shell. Enter the values from [the configuration section](#configure-the-backend) when prompted.

```bash
{
  export GEMINI_API_URL='https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent'
  read -rsp "Gemini API key: " GEMINI_API_KEY
  printf '\n'
  read -rsp "Backend token: " APP_SECURITY_TOKEN
  printf '\n'
  export GEMINI_API_KEY APP_SECURITY_TOKEN
  sh ./mvnw spring-boot:run
}
```

The default local address is `http://localhost:8080`. Keep the terminal open. [Continue to the API test](#test-the-api).

## Deploy on Render

Skip this section if you chose the local route.

1. In [Render Dashboard](https://dashboard.render.com/), select **New → Web Service**.
2. Choose **Public Git Repository** and enter `https://github.com/SangaTharun/email-reply-backend`. To deploy your own changes, connect your fork instead.
3. Select the branch to deploy (`main` for this repository). Use **Docker** and the [Dockerfile](https://github.com/SangaTharun/email-reply-backend/blob/main/Dockerfile) in the repository root. Leave **Root Directory** blank.
4. Add `GEMINI_API_KEY`, `GEMINI_API_URL` and `APP_SECURITY_TOKEN` from [Configure the backend](#configure-the-backend) under **Environment**. Review the service plan, deploy and wait for **Live**.
5. Copy the exact HTTPS address Render shows. Replace `YOUR-SERVICE-NAME.onrender.com` in the examples below with your actual hostname.

![Render Web Service configuration showing Docker, the main branch and an empty Root Directory](docs/images/render-setup.png)

*Check the Docker runtime, branch and root directory. The screenshot shows a paid plan as an example. Choose your own plan and confirm the price before deploying.*

Render hosts the API. You still need to load the extension on your computer. See [Render web services](https://render.com/docs/web-services) and [Docker builds](https://render.com/docs/docker).

**Find your API URL** — Copy the HTTPS address from your Render service and append `/api/email/generate` once. In the next steps, replace `YOUR-SERVICE-NAME.onrender.com` with the exact hostname that Render assigned to you.

## Test the API

### Postman

Create a **POST** request in an API client such as [Postman](https://www.postman.com/downloads/). Use the URL for your setup. Check that it points to your backend before adding the token.

| Backend | Request URL |
|---|---|
| Local | `http://localhost:8080/api/email/generate` |
| Render | `https://YOUR-SERVICE-NAME.onrender.com/api/email/generate` |

1. Under **Headers**, set `Content-Type` to `application/json`. Set `X-API-Key` to the **value** of your `APP_SECURITY_TOKEN`. Keep this value private.
2. Select **Body → raw → JSON** and paste the sample below.
3. Click **Send** in Postman. This calls Gemini and may use your quota.

```json
{
  "emailContent": "Can we move our practice session to Friday at 3 pm?",
  "tone": "professional"
}
```

**Expected result** — `200 OK` with a plain-text reply. The wording can vary. A `404` at `/` is normal because the backend has no home page. Use the POST request above to verify it.

For a quick authentication check, disable the `X-API-Key` header and repeat the request. Expect `401 Unauthorized`. Re-enable it for the next valid request.

### Expected responses

| Test | Expected response |
|---|---|
| Correct token + valid request | `200 OK` |
| No token or incorrect token | `401 Unauthorized` |
| Too many requests in a short window | `429 Too Many Requests` |

The example implementation uses an **in-memory, instance-wide** rate limiter (10 requests per minute in the demonstrated configuration). This is not a production-grade distributed quota system and resets when the application restarts.

### Test from a local terminal

Open a second terminal while the server runs on port 8080. Choose one command and enter your saved backend token when prompted.

**Windows PowerShell**

```powershell
& {
    $token = Read-Host "Backend token" -AsSecureString
    $headers = @{ "X-API-Key" = [System.Net.NetworkCredential]::new("", $token).Password }
    $body = '{"emailContent":"Can we meet on Friday?","tone":"professional"}'
    Invoke-RestMethod -Method Post -Uri "http://localhost:8080/api/email/generate" -Headers $headers -ContentType "application/json" -Body $body
}
```

**Bash + curl**

```bash
(
  read -rsp "Backend token: " token
  printf '\n'
  printf 'X-API-Key: %s\n' "$token" |
    curl -sS -i 'http://localhost:8080/api/email/generate' \
      -H @- -H 'Content-Type: application/json' \
      -d '{"emailContent":"Can we meet on Friday?","tone":"professional"}'
)
```

## Connect the extension

Edit these two files inside [chrome-extension/](https://github.com/SangaTharun/email-reply-backend/tree/main/chrome-extension). Choose **one row** and replace the existing URL in each file. Leave the Gmail `matches` entry unchanged.

| Backend | [background.js](https://github.com/SangaTharun/email-reply-backend/blob/main/chrome-extension/background.js) · `API_URL` | [manifest.json](https://github.com/SangaTharun/email-reply-backend/blob/main/chrome-extension/manifest.json) · entry in `host_permissions` |
|---|---|---|
| Local | `http://localhost:8080/api/email/generate` | `http://localhost:8080/*` |
| Render | `https://YOUR-SERVICE-NAME.onrender.com/api/email/generate` | `https://YOUR-SERVICE-NAME.onrender.com/*` |

If you change the local port, update both files and the test URL. For Render, check that both hosts match your own service before entering a token.

### Local configuration

In `background.js`, replace the existing `API_URL` declaration.

```javascript
const API_URL = "http://localhost:8080/api/email/generate";
```

In `manifest.json`, replace only the existing `host_permissions` array value with the following array.

```json
["http://localhost:8080/*"]
```

### Render configuration

Replace `YOUR-SERVICE-NAME` in both examples with the subdomain shown in Render.

**background.js**

```javascript
const API_URL =
  "https://YOUR-SERVICE-NAME.onrender.com/api/email/generate";
```

**manifest.json** — Use this array as the value of `host_permissions`.

```json
["https://YOUR-SERVICE-NAME.onrender.com/*"]
```

Save both files. Leave the API token out of the source code.

## Install in Chrome

1. Paste `chrome://extensions` into the Chrome address bar, press Enter and enable **Developer mode**.
2. Choose **Load unpacked** and select the `chrome-extension` folder containing `manifest.json`.
3. Find **Email Writer Assistant**. Open **Details → Extension options**.
4. Paste the same `APP_SECURITY_TOKEN` into **API Security Token** and click **Save Token**. Look for `Token saved successfully.` The Gemini key stays on the backend.

Keep the unpacked folder in place. After editing its files, click **Reload** on the extension card and refresh Gmail. See [Chrome’s installation guide](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world).

## Try your first reply

1. Open [Gmail](https://mail.google.com/) and refresh the tab.
2. Open a single test email, for example *Can we move our practice session to Friday at 3 pm?*
3. Click **Reply**. Look for **AI Reply** near the compose controls.
4. Click **AI Reply** once. The button changes to **Generating...** while you wait.
5. Review the draft, including the recipient, time and any commitments. Discard it if you are only testing.

**Success** — The suggested text appears inside the correct Gmail reply box without sending a message.

## Troubleshooting

| Symptom | What to check |
|---|---|
| Startup fails | Check JDK 21, all three variables in the process you launched, token length and whether port 8080 is already in use. |
| `401 Unauthorized` | Check the token in Postman or Chrome against the backend value. Save it again after a rotation. |
| `429 Too Many Requests` | Wait 60 seconds. Each backend instance allows 10 authenticated requests per 60-second window, shared across callers. Restarting it resets the count. |
| `500 Internal Server Error` | Inspect the terminal or Render logs. Check the full Gemini endpoint, key, model access and quota. |
| `Failed to fetch` | Verify the API is running, test the POST again and compare both extension URLs with [the extension settings](#connect-the-extension). |
| Missing button or wrong draft | Close other drafts, open one message, reload the extension and refresh Gmail. The script uses the first matching Gmail elements, so multiple open messages can confuse it. |
| `Invalid email content` | Try a short message. The extension checks for nonblank text and a JavaScript `length` of at most 20,000. |
| Render build fails | Check the deployment logs and confirm the root Dockerfile is selected. |
| Extension settings are missing | Open Email Writer Assistant → Details and check that you loaded the folder containing the manifest. |

**Troubleshooting tip:** For extension background errors, visit `chrome://extensions`, find your extension, and inspect the **Service worker**. For Gmail button errors, open Gmail DevTools and inspect the Console.

## Security and privacy

- **Never commit** Gemini API keys or backend tokens, even to a private repository.
- Keep `.env`, credentials, and sensitive IDE configurations out of Git.
- Rotate credentials immediately if exposed. Deleting a secret from the latest commit does **not** remove it from Git history.
- `chrome.storage.local` is convenient for personal settings but **not an encrypted secrets vault**.
- A shared API token plus in-memory rate limiting is **basic protection**, not complete production authentication.
- Limit data sent to Gemini. Do not process confidential company or third-party messages without permission.
- Always review AI-generated replies for correctness, tone, privacy, and unintended commitments.
- Gmail's HTML structure can change, requiring updates to selectors in `content.js`.

## Developer resources

| Topic | Official resource |
|---|---|
| Java | [dev.java](https://dev.java/learn/) |
| Spring Boot | [Spring Boot documentation](https://docs.spring.io/spring-boot/index.html) |
| REST APIs | [Spring REST guide](https://spring.io/guides/gs/rest-service) |
| Gemini API | [Gemini API docs](https://ai.google.dev/gemini-api/docs) |
| Gemini API key | [Google AI Studio](https://aistudio.google.com/apikey) |
| Chrome extensions | [Chrome Extensions docs](https://developer.chrome.com/docs/extensions/) |
| Extension installation | [Load unpacked tutorial](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world) |
| Docker | [Docker getting started](https://docs.docker.com/get-started/) |
| Render Docker deployment | [Render Docker docs](https://render.com/docs/docker) |
| Render secrets | [Environment variables](https://render.com/docs/configure-environment-variables) |
| Git | [Git documentation](https://git-scm.com/doc) |
| GitHub | [GitHub Docs](https://docs.github.com/en) |
| Postman | [Postman learning center](https://learning.postman.com/) |

## Contributing and license

[Report an issue](https://github.com/SangaTharun/email-reply-backend/issues) or [submit a pull request](https://github.com/SangaTharun/email-reply-backend/pulls). Include the steps, expected result and actual result. Use fictional messages and remove secrets from logs and screenshots.

This repository currently has no `LICENSE` file.

[Back to start](#start-here) · [Table of contents](#table-of-contents)
