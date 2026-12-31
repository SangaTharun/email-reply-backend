# ✉️ Gmail AI Reply Assistant

### Spring Boot + Google Gemini AI + Chrome Extension + Docker + Render

**A practical, beginner-friendly, end-to-end project guide — in English and हिंदी.**

> **Project:** [email-reply-backend](https://github.com/SangaTharun/email-reply-backend)  
> **Status:** Personal learning / demonstration project  
> **Important:** Never upload API keys, backend access tokens, private emails, or `.env` files to GitHub.

---

## 📁 Chrome extension source code / Chrome एक्सटेंशन सोर्स कोड

The Chrome extension source is intended to live in the **`chrome-extension/` directory of this same repository**. It is separate from the Spring Boot application under `src/`. The links below will work **after you upload the files and commit them to `main`**.

Chrome Extension का कोड इसी Repository के **`chrome-extension/`** फोल्डर में रखें। यह Backend के `src/` से अलग है। नीचे दिए गए लिंक **फाइलें GitHub पर अपलोड करके `main` में Commit करने के बाद** काम करेंगे।

| Source file / फ़ाइल | Purpose / काम |
|---|---|
| [`manifest.json`](https://github.com/SangaTharun/email-reply-backend/blob/main/chrome-extension/manifest.json) | Chrome permissions, scripts and settings |
| [`content.js`](https://github.com/SangaTharun/email-reply-backend/blob/main/chrome-extension/content.js) | Gmail AI Reply button |
| [`content.css`](https://github.com/SangaTharun/email-reply-backend/blob/main/chrome-extension/content.css) | Button styling |
| [`background.js`](https://github.com/SangaTharun/email-reply-backend/blob/main/chrome-extension/background.js) | Authenticated API request |
| [`options.html`](https://github.com/SangaTharun/email-reply-backend/blob/main/chrome-extension/options.html) | Settings interface |
| [`options.js`](https://github.com/SangaTharun/email-reply-backend/blob/main/chrome-extension/options.js) | Save local access token |

**[Browse the complete Chrome extension folder](https://github.com/SangaTharun/email-reply-backend/tree/main/chrome-extension)** (available after commit).

**Before installing / इंस्टॉल करने से पहले:** Replace `YOUR-SERVICE-NAME` in **both** `chrome-extension/background.js` and `chrome-extension/manifest.json` with **your own Render service name**. Keep the `/api/email/generate` path. Do not copy the maintainer's private token or Gemini key.

**Local-only option / लोकल विकल्प:** To test without Render, replace the URL with `http://localhost:8080/api/email/generate` in `background.js` and add `http://localhost:8080/*` to `host_permissions` in `manifest.json`. Start the backend locally first.

**GitHub safety / GitHub सुरक्षा:** Upload the extension as a new directory. Do **not** replace `pom.xml`, `Dockerfile`, `src/`, or Render environment variables. A commit that only adds `chrome-extension/` and updates this README does not change the Spring Boot build. If Render automatically redeploys on every push, it may still run a new deployment of the same backend code; verify the service remains Live.

---

# 🌍 ENGLISH — COMPLETE SETUP GUIDE

## 1. What does this project do?

**Gmail AI Reply Assistant** helps you draft email replies using **Google Gemini AI**. A custom Chrome extension adds an **AI Reply** button inside Gmail. When clicked, the extension sends the email text to a **Spring Boot REST API**, which calls Gemini and returns a suggested reply. The extension inserts the result into Gmail's compose box for your review.

**You remain responsible for checking and sending the reply.** The application does not need to send emails automatically.

### Main features

- Gmail **AI Reply** button next to the compose controls.
- Java / Spring Boot backend with a REST endpoint.
- Google Gemini AI integration.
- Configurable reply tone (the supplied extension uses `professional`).
- Backend access token through the `X-API-Key` header.
- Basic in-memory request rate limiting.
- Docker-based deployment to Render.
- Extension settings page for storing the backend access token locally.

## 2. How it works — architecture

```text
┌─────────────────────────────────────────────────┐
│ Gmail in Google Chrome                          │
│  └─ AI Reply button (content.js)                │
└──────────────────────┬──────────────────────────┘
                       │ chrome.runtime.sendMessage
                       ▼
┌─────────────────────────────────────────────────┐
│ Chrome Extension Background Service Worker      │
│  └─ background.js                                │
│  └─ Reads token from chrome.storage.local        │
└──────────────────────┬──────────────────────────┘
                       │ HTTPS POST + X-API-Key
                       ▼
┌─────────────────────────────────────────────────┐
│ Spring Boot REST API                             │
│  └─ Authentication + basic rate limiting         │
│  └─ POST /api/email/generate                     │
└──────────────────────┬──────────────────────────┘
                       │ Gemini API request
                       ▼
┌─────────────────────────────────────────────────┐
│ Google Gemini AI                                 │
│  └─ Generates suggested reply                    │
└──────────────────────┬──────────────────────────┘
                       │ Reply text travels back
                       ▼
             Gmail compose / reply box
```

**Privacy notice:** Email content is transmitted to your backend and to Google's Gemini service. Do not use confidential, regulated, or workplace email without appropriate authorization and reviewing the relevant privacy policies.

## 3. Technology stack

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

## 4. Prerequisites

Install or prepare:

1. **Java JDK 21** — [Eclipse Temurin](https://adoptium.net/temurin/releases/)
2. **Git** — [git-scm.com](https://git-scm.com/downloads)
3. **IntelliJ IDEA** (optional) — [jetbrains.com/idea](https://www.jetbrains.com/idea/)
4. **Maven** (or use the repository's Maven Wrapper, if included) — [maven.apache.org](https://maven.apache.org/download.cgi)
5. **Google Chrome** — [google.com/chrome](https://www.google.com/chrome/)
6. **Postman** (optional) — [postman.com/downloads](https://www.postman.com/downloads/)
7. **Google AI Studio API key** — [aistudio.google.com/apikey](https://aistudio.google.com/apikey)
8. **Docker Desktop** (optional for local Docker builds) — [docker.com/products/docker-desktop](https://www.docker.com/products/docker-desktop/)
9. **Render account** (for hosting) — [render.com](https://render.com/)

Verify the development tools:

```bash
java -version
mvn -version
git --version
```

Use Java **21** for this project. If the repository includes `mvnw` / `mvnw.cmd`, the Maven Wrapper can replace a separate Maven installation.

## 5. Clone the backend repository

```bash
git clone https://github.com/SangaTharun/email-reply-backend.git
cd email-reply-backend
```

Open this directory in IntelliJ IDEA. Allow Maven to import and download dependencies.

> **Repository scope:** The GitHub link above contains the backend and, after uploading, the `chrome-extension/` directory. The extension installation steps below require the extension source folder (`manifest.json`, `content.js`, `background.js`, `content.css`, `options.html`, `options.js`). Use the `chrome-extension/` folder linked above after it has been committed. **Cloning only the backend does not install the Chrome extension.**

## 6. Create your Gemini API key

1. Visit [Google AI Studio — API keys](https://aistudio.google.com/apikey).
2. Sign in and create an API key for a project that supports the Gemini API.
3. Copy it to a secure location.
4. **Do not put the key directly in Java source code, `application.properties`, the extension, or GitHub.**

API access, quotas, model availability, and billing rules can change; consult the current [Gemini API documentation](https://ai.google.dev/gemini-api/docs).

## 7. Configure backend environment variables

The backend expects these settings:

| Environment variable | Example / meaning | Secret? |
|---|---|---|
| `GEMINI_API_KEY` | Your own Google Gemini API key | **Yes** |
| `GEMINI_API_URL` | `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent` | No |
| `APP_SECURITY_TOKEN` | A random secret of at least 32 characters | **Yes** |
| `PORT` | `8080` locally; hosting platform can assign another port | No |

The relevant Spring configuration should map environment variables like this:

```properties
spring.application.name=email-reply
server.port=${PORT:8080}
gemini.api.url=${GEMINI_API_URL}
gemini.api.key=${GEMINI_API_KEY}
app.security.token=${APP_SECURITY_TOKEN}
```

**Important:** These lines describe the expected configuration. Check your repository's actual `src/main/resources/application.properties` before changing it.

### Generate a secure token on Windows PowerShell

```powershell
$bytes = New-Object byte[] 32
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$rng.GetBytes($bytes)
$token = [BitConverter]::ToString($bytes).Replace("-", "")
$token
$rng.Dispose()
```

This generates a random 64-character hexadecimal token. **Use your own output, never a sample token from documentation.**

### Configure IntelliJ IDEA

1. Open **Run → Edit Configurations**.
2. Select your Spring Boot run configuration.
3. Add `GEMINI_API_KEY`, `GEMINI_API_URL`, and `APP_SECURITY_TOKEN` under **Environment variables**.
4. Save and start the application.

Do not commit local IDE settings containing secrets.

## 8. Run the backend locally

On Windows, from the backend project folder:

```powershell
mvn spring-boot:run
```

Or, if the project includes Maven Wrapper:

```powershell
.\mvnw.cmd spring-boot:run
```

The default local base URL is:

```text
http://localhost:8080
```

A successful startup means the API server is running; the root `/` path is not necessarily a webpage and may return 404. Test the actual API endpoint below.

## 9. Test the API in Postman

**Method:** `POST`  
**URL:** `http://localhost:8080/api/email/generate`

**Headers:**

```http
Content-Type: application/json
X-API-Key: YOUR_OWN_APP_SECURITY_TOKEN
```

**Body → raw → JSON:**

```json
{
  "emailContent": "Hello, could you please share an update on the project?",
  "tone": "professional"
}
```

**Expected result:** HTTP `200 OK` with a generated reply as plain text.

### Security test cases

| Test | Expected response |
|---|---|
| Correct token + valid request | `200 OK` |
| No token or incorrect token | `401 Unauthorized` |
| Too many requests in a short window | `429 Too Many Requests` |

The example implementation uses an **in-memory, instance-wide** rate limiter (10 requests per minute in the demonstrated configuration). This is not a production-grade distributed quota system and resets when the application restarts.

### Optional curl example

```bash
curl -X POST "http://localhost:8080/api/email/generate" \
  -H "Content-Type: application/json" \
  -H "X-API-Key: YOUR_OWN_APP_SECURITY_TOKEN" \
  -d '{"emailContent":"Please send the project status.","tone":"professional"}'
```

The example above is for Bash / Git Bash. On Windows PowerShell, Postman is often simpler because shell quoting differs.

## 10. Deploy the backend with Docker on Render

### Step A — Confirm the Dockerfile

The backend repository should contain a `Dockerfile` that builds the Java application and runs the resulting JAR. Review it before deployment. If your fork has no Dockerfile, add a Java 21-compatible Dockerfile appropriate to your actual Maven build output.

### Step B — Push your code to GitHub

```bash
git status
git add .
git commit -m "Prepare backend for deployment"
git push origin main
```

**Before `git add .`, inspect `git status` and ensure no secrets, `.env` files, or generated sensitive files are tracked.** If your branch is not named `main`, use your actual branch name.

### Step C — Create a Render web service

1. Sign in to [Render Dashboard](https://dashboard.render.com/).
2. Select **New → Web Service**.
3. Connect your own GitHub fork or repository.
4. Choose the branch to deploy.
5. Select **Docker** as the runtime/language.
6. Set the environment variables listed in Section 7.
7. Deploy and wait for the service status to become **Live**.

Render supports building Docker images from the repository Dockerfile. See [Render Docker documentation](https://render.com/docs/docker) and [Render environment variables](https://render.com/docs/configure-environment-variables).

### Step D — Test your own deployed URL

Render provides a URL resembling:

```text
https://YOUR-SERVICE-NAME.onrender.com
```

Send a POST request to:

```text
https://YOUR-SERVICE-NAME.onrender.com/api/email/generate
```

Include the same `X-API-Key` header and JSON body used locally. **Do not assume another developer's hosted backend or token is available for your use.**

## 11. Install and configure the Chrome extension

### Required extension files

**Source links:** See the clickable file table near the top of this README. Download or clone the whole repository, then use the `chrome-extension/` folder.

```text
chrome-extension/
├── manifest.json
├── content.js
├── content.css
├── background.js
├── options.html
├── options.js
```

The extension uses **Manifest V3**. Its background service worker sends requests to the Spring Boot API, and the Gmail content script displays the AI Reply button.

### Point the extension at your own backend

In `background.js`, set the API URL to **your** Render service:

```javascript
const API_URL =
  "https://YOUR-SERVICE-NAME.onrender.com/api/email/generate";
```

In `manifest.json`, ensure `host_permissions` includes your backend origin:

```json
"host_permissions": [
  "https://YOUR-SERVICE-NAME.onrender.com/*"
]
```

The provided `chrome-extension/background.js` sends requests from its background service worker with the header `X-API-Key`. Never hardcode a real API token in `background.js`.

### Load the extension into Chrome

1. Open `chrome://extensions`.
2. Turn on **Developer mode**.
3. Click **Load unpacked**.
4. Select the extension folder containing `manifest.json`.
5. Open the extension's **Details → Extension options** page.
6. Enter the **same `APP_SECURITY_TOKEN`** used on your backend; save it.
7. Open Gmail and refresh the tab.
8. Open an email, click **Reply**, and look for **AI Reply** near the compose controls.
9. Click **AI Reply**; review and edit the generated draft before sending.

Chrome's official [Load unpacked guide](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world) explains the installation process.

**Keep the unpacked extension folder on your computer.** Chrome needs access to those files for this installation method.

## 12. Common problems and fixes

| Problem | Possible cause | What to check |
|---|---|---|
| `401 Unauthorized` | Missing / wrong token | Ensure Chrome options and backend `APP_SECURITY_TOKEN` match |
| `429 Too Many Requests` | Rate limit exceeded | Wait for the limit window; avoid repeated clicks |
| `500 Internal Server Error` | Gemini API or backend failure | Check Render logs, Gemini key, model access, quotas |
| Extension button missing | Gmail layout changed / extension not reloaded | Reload extension and Gmail; inspect content script selectors |
| `Failed to fetch` | Wrong URL, service unavailable, permissions | Check Render URL, `host_permissions`, HTTPS and service logs |
| Extension options unavailable | Missing options files or manifest entry | Check `options.html`, `options.js`, and `options_page` |
| Render deploy fails | Docker or Java build error | Inspect build logs and Java 21 configuration |
| API works locally but not on Render | Missing Render environment variables | Check service environment and deploy logs |

**Troubleshooting tip:** For extension background errors, visit `chrome://extensions`, find your extension, and inspect the **Service worker**. For Gmail button errors, open Gmail DevTools and inspect the Console.

## 13. Security and responsible use

- **Never commit** Gemini API keys or backend tokens, even to a private repository.
- **Never reuse** the repository author's token; generate your own.
- Keep `.env`, credentials, and sensitive IDE configurations out of Git.
- Rotate credentials immediately if exposed; deleting a secret from the latest commit does **not** remove it from Git history.
- `chrome.storage.local` is convenient for personal settings but **not an encrypted secrets vault**.
- A shared API token plus in-memory rate limiting is **basic protection**, not complete production authentication.
- Limit data sent to Gemini. Do not process confidential company or third-party messages without permission.
- Always review AI-generated replies for correctness, tone, privacy, and unintended commitments.
- Gmail's HTML structure can change, requiring updates to selectors in `content.js`.

## 14. Learning resources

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

---

# 🇮🇳 हिंदी — पूरी इंस्टॉलेशन और इम्प्लीमेंटेशन गाइड

## 1. यह प्रोजेक्ट क्या करता है?

**Gmail AI Reply Assistant** एक Chrome Extension और Spring Boot Backend से बना AI प्रोजेक्ट है। जब आप Gmail में किसी ईमेल का **Reply** खोलकर **AI Reply** बटन दबाते हैं, तो एक्सटेंशन ईमेल का टेक्स्ट आपके Spring Boot API को भेजता है। Backend, **Google Gemini AI** की मदद से जवाब तैयार करता है और वह जवाब Gmail के reply box में डाल दिया जाता है।

**महत्वपूर्ण:** जवाब भेजने से पहले उसे पढ़ना और सही करना आपकी ज़िम्मेदारी है। यह प्रोजेक्ट अपने-आप ईमेल भेजने के लिए नहीं बनाया गया है।

### मुख्य सुविधाएँ

- Gmail में **AI Reply** बटन।
- **Java 21 और Spring Boot** पर बना REST API।
- **Gemini AI** से जवाब तैयार करना।
- `X-API-Key` से सामान्य API सुरक्षा।
- बार-बार रिक्वेस्ट रोकने के लिए बेसिक **Rate Limiting**।
- **Docker + Render** से Backend Hosting।
- Extension Settings में अपना Token सेव करने की सुविधा।

## 2. पूरा सिस्टम कैसे काम करता है?

```text
Gmail में AI Reply बटन दबाएँ
             ↓
Chrome Extension (content.js)
             ↓
Background Service Worker (background.js)
             ↓
X-API-Key के साथ HTTPS Request
             ↓
Spring Boot REST API
             ↓
Google Gemini AI
             ↓
AI से तैयार Reply
             ↓
Gmail Reply Box
```

**प्राइवेसी:** ईमेल का टेक्स्ट आपके Backend और Google Gemini तक जाता है। कंपनी या किसी अन्य व्यक्ति के गोपनीय ईमेल के लिए अनुमति के बिना इसका इस्तेमाल न करें।

## 3. किन चीज़ों की ज़रूरत होगी?

शुरू करने से पहले ये टूल तैयार रखें:

1. [Java JDK 21](https://adoptium.net/temurin/releases/)
2. [Git](https://git-scm.com/downloads)
3. [IntelliJ IDEA](https://www.jetbrains.com/idea/) या दूसरा Java IDE
4. [Apache Maven](https://maven.apache.org/download.cgi) (यदि Maven Wrapper मौजूद नहीं है)
5. [Google Chrome](https://www.google.com/chrome/)
6. [Postman](https://www.postman.com/downloads/) — API टेस्ट करने के लिए
7. [Google AI Studio](https://aistudio.google.com/apikey) — Gemini API Key बनाने के लिए
8. [Render](https://render.com/) — Backend ऑनलाइन चलाने के लिए
9. [Docker](https://www.docker.com/products/docker-desktop/) — Docker को लोकल में टेस्ट करने के लिए (वैकल्पिक)

इन कमांड से Java, Maven और Git चेक करें:

```bash
java -version
mvn -version
git --version
```

## 4. GitHub से Backend डाउनलोड करें

Git Bash या Terminal में चलाएँ:

```bash
git clone https://github.com/SangaTharun/email-reply-backend.git
cd email-reply-backend
```

इसके बाद इस फोल्डर को IntelliJ IDEA में खोलें। Maven Dependencies डाउनलोड होने दें।

> **ध्यान दें:** यह लिंक Backend Repository का है। Gmail Extension चलाने के लिए `manifest.json`, `content.js`, `background.js`, `content.css`, `options.html`, और `options.js` वाली Extension Directory भी चाहिए। ये फाइलें इसी Repository के `chrome-extension/` फोल्डर में उपलब्ध होंगी, जब इन्हें Commit किया जाएगा। सिर्फ Backend Clone करने से Extension इंस्टॉल नहीं होगा।

## 5. Gemini API Key बनाएँ

1. [Google AI Studio](https://aistudio.google.com/apikey) खोलें।
2. Google Account से Sign in करें।
3. Gemini API Key बनाएँ।
4. Key को सुरक्षित रखें।
5. **API Key को GitHub, Java Source Code या Chrome Extension में कभी पेस्ट न करें।**

API के मॉडल, लिमिट और कीमत की ताज़ा जानकारी के लिए [Gemini API Docs](https://ai.google.dev/gemini-api/docs) देखें।

## 6. Environment Variables सेट करें

Backend में इन Variables की ज़रूरत है:

| Variable | क्या भरना है? |
|---|---|
| `GEMINI_API_KEY` | अपनी Gemini API Key |
| `GEMINI_API_URL` | `https://generativelanguage.googleapis.com` |
| `APP_SECURITY_TOKEN` | अपना Random Security Token (कम से कम 32 अक्षर) |
| `PORT` | लोकल में `8080` (वैकल्पिक) |

`application.properties` में इन Variables का Mapping इस तरह होना चाहिए:

```properties
spring.application.name=email-reply
server.port=${PORT:8080}
gemini.api.url=${GEMINI_API_URL}
gemini.api.key=${GEMINI_API_KEY}
app.security.token=${APP_SECURITY_TOKEN}
```

**नोट:** अपने Repository की मौजूदा `application.properties` फाइल पहले चेक करें।

### Windows PowerShell में Token बनाएँ

```powershell
$bytes = New-Object byte[] 32
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$rng.GetBytes($bytes)
$token = [BitConverter]::ToString($bytes).Replace("-", "")
$token
$rng.Dispose()
```

इससे 64 अक्षरों का Random Token मिलेगा। यही Token Backend और Chrome Extension, दोनों में इस्तेमाल होगा।

### IntelliJ में Variables डालें

1. **Run → Edit Configurations** खोलें।
2. Spring Boot Configuration चुनें।
3. **Environment variables** में ऊपर दिए गए Variables जोड़ें।
4. Save करके Application चलाएँ।

## 7. Backend लोकल में चलाएँ

Terminal में:

```powershell
mvn spring-boot:run
```

यदि Maven Wrapper उपलब्ध है:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend सामान्यतः यहाँ चलेगा:

```text
http://localhost:8080
```

ब्राउज़र में `/` खोलने पर 404 दिखना ज़रूरी नहीं कि Error हो; इस प्रोजेक्ट में असली API Endpoint टेस्ट करें।

## 8. Postman में API टेस्ट करें

**Method:** `POST`  
**URL:** `http://localhost:8080/api/email/generate`

**Headers:**

```http
Content-Type: application/json
X-API-Key: YOUR_OWN_APP_SECURITY_TOKEN
```

**Body → raw → JSON:**

```json
{
  "emailContent": "Hello, please share an update on the project.",
  "tone": "professional"
}
```

**Expected Result:** `200 OK` और AI से तैयार Reply Text।

### Security Test

| स्थिति | Expected HTTP Status |
|---|---|
| सही Token | `200 OK` |
| गलत या खाली Token | `401 Unauthorized` |
| बहुत ज़्यादा Requests | `429 Too Many Requests` |

इस Demo में Rate Limiter मेमोरी में काम करता है; सर्वर रीस्टार्ट होने पर इसकी गिनती रीसेट हो सकती है।

## 9. Render पर Backend Deploy करें

1. अपने GitHub Repository में `Dockerfile` की जाँच करें।
2. सुनिश्चित करें कि Code GitHub पर Push हो चुका है।
3. [Render Dashboard](https://dashboard.render.com/) खोलें।
4. **New → Web Service** चुनें।
5. अपना GitHub Repository Connect करें।
6. Runtime / Language में **Docker** चुनें।
7. `GEMINI_API_KEY`, `GEMINI_API_URL`, और `APP_SECURITY_TOKEN` को Environment Variables में जोड़ें।
8. Deploy करें और Service का Status **Live** होने तक इंतज़ार करें।

आपको अपनी URL मिलेगी, उदाहरण के लिए:

```text
https://YOUR-SERVICE-NAME.onrender.com
```

अब Postman में इस URL को टेस्ट करें:

```text
https://YOUR-SERVICE-NAME.onrender.com/api/email/generate
```

**ध्यान दें:** हर Developer को अपनी Gemini Key, Security Token और Render Service बनानी चाहिए।

## 10. Chrome Extension इंस्टॉल करें

### Extension फोल्डर की फाइलें

**Source Links:** README की शुरुआत में सभी 6 फाइलों के GitHub लिंक दिए गए हैं। Repository Clone करें और `chrome-extension/` फोल्डर इस्तेमाल करें।

```text
chrome-extension/
├── manifest.json
├── content.js
├── content.css
├── background.js
├── options.html
├── options.js
```

### अपनी Render URL लगाएँ

`background.js` में:

```javascript
const API_URL =
  "https://YOUR-SERVICE-NAME.onrender.com/api/email/generate";
```

`manifest.json` में अपनी Service को Permission दें:

```json
"host_permissions": [
  "https://YOUR-SERVICE-NAME.onrender.com/*"
]
```

### Chrome में Load करें

1. Chrome में `chrome://extensions` खोलें।
2. **Developer mode** चालू करें।
3. **Load unpacked** पर क्लिक करें।
4. Extension फोल्डर चुनें, जिसमें `manifest.json` मौजूद हो।
5. Extension के **Details → Extension options** खोलें।
6. अपना `APP_SECURITY_TOKEN` डालकर Save करें।
7. Gmail खोलें और पेज Refresh करें।
8. किसी ईमेल का **Reply** खोलें।
9. **AI Reply** बटन दबाएँ।
10. तैयार जवाब पढ़ें, ज़रूरत हो तो बदलें और फिर खुद Send करें।

**महत्वपूर्ण:** `Load unpacked` से इंस्टॉल करने पर Extension का लोकल फोल्डर डिलीट न करें। Chrome को इसकी फाइलें चाहिए होती हैं।

## 11. सामान्य Errors और Solutions

| Error | क्या करें? |
|---|---|
| `401 Unauthorized` | Backend और Extension में Token एक जैसा रखें। |
| `429 Too Many Requests` | थोड़ी देर रुककर फिर Request भेजें। |
| `500 Internal Server Error` | Render Logs, Gemini API Key और API Quota चेक करें। |
| Gmail में AI Reply बटन नहीं दिखता | Extension और Gmail Reload करें; Gmail Selectors चेक करें। |
| `Failed to fetch` | Render URL, HTTPS और `host_permissions` चेक करें। |
| Render Deploy Fail | Dockerfile, Build Logs और Java Version चेक करें। |
| Extension Settings नहीं खुलती | `options.html`, `options.js`, `manifest.json` चेक करें। |

## 12. Security — बहुत ज़रूरी बातें

- Gemini API Key और Security Token को **कभी Public GitHub Repository में Upload न करें**।
- अपना Token खुद बनाएँ; किसी और का Token इस्तेमाल न करें।
- Secret Leak होने पर तुरंत नया Token / Key बनाएँ और पुराना रद्द करें।
- `chrome.storage.local` कोई Encrypted Secret Vault नहीं है।
- Demo Authentication और Rate Limiting, Production-level Security का पूरा विकल्प नहीं हैं।
- कंपनी के Confidential Emails या दूसरे लोगों के Private Data का इस्तेमाल बिना अनुमति न करें।
- AI से तैयार Reply भेजने से पहले उसकी Accuracy और Tone ज़रूर जाँचें।

## 13. सीखने के लिए उपयोगी Resources

| विषय | लिंक |
|---|---|
| Java | [Java Learning](https://dev.java/learn/) |
| Spring Boot | [Spring Boot Documentation](https://docs.spring.io/spring-boot/index.html) |
| REST API | [Spring REST Tutorial](https://spring.io/guides/gs/rest-service) |
| Gemini AI | [Gemini API Documentation](https://ai.google.dev/gemini-api/docs) |
| Chrome Extension | [Chrome Extension Docs](https://developer.chrome.com/docs/extensions/) |
| Docker | [Docker Getting Started](https://docs.docker.com/get-started/) |
| Render | [Render Documentation](https://render.com/docs/) |
| Git / GitHub | [Git Documentation](https://git-scm.com/doc) · [GitHub Docs](https://docs.github.com/en) |
| Postman | [Postman Learning Center](https://learning.postman.com/) |

---

# 🤝 Contributing / योगदान

Contributions, bug reports, and documentation improvements are welcome. Please open a GitHub Issue or Pull Request. Do not include real email content, passwords, API keys, or access tokens in issues or pull requests.

# 📄 License / लाइसेंस

**No license is specified in this README.** Unless the repository owner adds a `LICENSE` file, visitors should not assume they have permission to redistribute or reuse the code beyond what applicable law permits. If you want others to freely reuse it, consider adding an appropriate open-source license.

# ⭐ Project note / प्रोजेक्ट नोट

This project is intended for learning **Java, Spring Boot, REST APIs, AI integration, Chrome Extensions, Docker, and deployment** through a real working application.

यह प्रोजेक्ट **Java, Spring Boot, REST API, AI Integration, Chrome Extension, Docker और Deployment** को एक वास्तविक प्रोजेक्ट के माध्यम से सीखने के लिए बनाया गया है।
