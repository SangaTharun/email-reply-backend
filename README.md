# Gmail AI Reply Assistant

[English setup](#setup-en) · [हिंदी में शुरू करें](#setup-hi) · [Source files / सोर्स फ़ाइलें](#source-files)

Once you’ve set up the extension, open an email in Gmail, click **Reply → AI Reply**, and review the suggested reply in the draft box. You decide what to edit and when to send it.

एक्सटेंशन सेट करने के बाद Gmail में कोई ईमेल खोलें और **Reply → AI Reply** पर क्लिक करें। जवाब का ड्राफ़्ट वहीं दिखाई देगा। उसे पढ़ें, ज़रूरत हो तो बदलें और फिर खुद भेजें।

> **Privacy / गोपनीयता**  
> Clicking **AI Reply** sends email text to your Spring Boot backend and then to Google Gemini, even when the backend runs on your computer. Start with a made-up email.  
> **AI Reply** पर क्लिक करने से ईमेल का टेक्स्ट आपके बैकएंड के ज़रिए Google Gemini तक जाता है। अपने कंप्यूटर पर बैकएंड चलाने पर भी ऐसा होता है। पहली बार किसी काल्पनिक संदेश से जाँच करें।

<a name="setup-en"></a>

## English

### 1. Choose where to run the backend

The repository includes a Java 21 API and an unpacked Chrome extension. You supply your own Gemini key and backend token. The extension always runs in Chrome.

| Choose one | What you need | When to use it |
|---|---|---|
| [Local setup](#local-en) | [JDK 21](https://adoptium.net/temurin/releases/?version=21) and internet access | Try the project on one computer. Keep the backend running while you use Gmail. |
| [Render setup](#render-en) | A [Render account](https://dashboard.render.com/) | Keep the API online without running Java on your computer. Render builds the included Dockerfile. |

Both routes need [Chrome](https://www.google.com/chrome/), Gmail, and access to the Gemini API. Start with steps 2 and 3, then follow **either 4A or 4B**. You can also test the API alone and stop after step 5.

### 2. Get the code

With [Git](https://git-scm.com/downloads) installed, run these commands in a terminal.

```bash
git clone https://github.com/SangaTharun/email-reply-backend.git
cd email-reply-backend
```

Alternatively, select **Code → Download ZIP** on GitHub and extract it. Open the folder containing `pom.xml`. It already contains [chrome-extension/](./chrome-extension/). You can complete setup without pushing any files to GitHub.

### 3. Prepare your settings

| Variable | How to get the value | Where to use it |
|---|---|---|
| `GEMINI_API_KEY` | Create a key in [Google AI Studio](https://aistudio.google.com/apikey). | Backend only |
| `GEMINI_API_URL` | Copy the complete model URL below, including `:generateContent`. | Backend only |
| `APP_SECURITY_TOKEN` | Generate a random 64-character string of letters and digits in a password manager. The minimum length is 32 characters. | Backend, API test and Chrome settings |

```text
https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent
```

Check [model availability](https://ai.google.dev/gemini-api/docs/models) and [pricing](https://ai.google.dev/gemini-api/docs/pricing) for your project. If you choose another model, replace only `gemini-3.5-flash-lite` with an ID that supports [generateContent](https://ai.google.dev/api/generate-content).

[application.properties](./src/main/resources/application.properties) already reads the three settings. Leave `PORT` unset to use `8080` locally or let Render supply it. Keep secrets out of source files, Git, shared API collections, and screenshots.

<details>
<summary>Optional — generate the backend token with Windows PowerShell</summary>

Run this once in a private terminal. Store the output securely for the backend and the extension. This command only generates a value.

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

</details>

<a name="local-en"></a>

### 4A. Start locally

Check that `java -version` reports Java 21. Choose **one** launch method. The [Maven Wrapper](https://maven.apache.org/wrapper/) downloads Maven on first use.

**[IntelliJ IDEA](https://www.jetbrains.com/idea/)**

1. Open the folder containing `pom.xml` and choose JDK 21 as the project SDK. Wait for the Maven import.
2. Open [EmailReplyApplication.java](./src/main/java/com/email/email_reply/EmailReplyApplication.java). Create a run configuration for its `main` method, or select the existing one under **Run → Edit Configurations**.
3. Add the three settings from step 3 under **Environment variables**. Keep the configuration private. Save and run it once.
4. Leave the application running and go to [step 5](#test-en). An IntelliJ run configuration applies to that launch. A separate terminal needs its own variables.

<details>
<summary>Windows PowerShell — run from the project folder</summary>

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

</details>

<details>
<summary>macOS or Linux — use Bash in the project folder</summary>

Run `bash` first if you use another shell. Enter the values from step 3 when prompted.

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

</details>

Wait for `Started EmailReplyApplication` in the logs. Keep the server running and [test the API](#test-en). If you used a terminal, stop it with **Ctrl+C** and close the session when finished.

<a name="render-en"></a>

### 4B. Deploy on Render

1. In [Render Dashboard](https://dashboard.render.com/), select **New → Web Service**.
2. Choose **Public Git Repository** and enter `https://github.com/SangaTharun/email-reply-backend`. To deploy your own changes, connect your fork instead.
3. Select the branch to deploy (`main` for this repository). Use **Docker** and the [Dockerfile](./Dockerfile) in the repository root. Leave **Root Directory** blank.
4. Add the three settings from step 3 under **Environment**. Review the service plan, deploy and wait for **Live**.
5. Copy the exact HTTPS address Render shows. Replace `YOUR-SERVICE-NAME.onrender.com` in the examples below with your actual hostname.

Render hosts the API. You still need to load the extension on your computer. See [Render web services](https://render.com/docs/web-services) and [Docker builds](https://render.com/docs/docker).

<a name="test-en"></a>

### 5. Test one request before opening Gmail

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

<details>
<summary>Optional — test the local API without Postman</summary>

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

</details>

### 6. Connect the Chrome extension

Edit these two files inside [chrome-extension/](./chrome-extension/). Choose **one row** and replace the existing URL in each file. Leave the Gmail `matches` entry unchanged.

| Backend | [background.js](./chrome-extension/background.js) · `API_URL` | [manifest.json](./chrome-extension/manifest.json) · entry in `host_permissions` |
|---|---|---|
| Local | `http://localhost:8080/api/email/generate` | `http://localhost:8080/*` |
| Render | `https://YOUR-SERVICE-NAME.onrender.com/api/email/generate` | `https://YOUR-SERVICE-NAME.onrender.com/*` |

If you change the local port, update both files and the test URL. For Render, check that both hosts match your own service before entering a token.

1. Open `chrome://extensions` and enable **Developer mode**.
2. Choose **Load unpacked** and select the `chrome-extension` folder containing `manifest.json`.
3. Find **Email Writer Assistant**. Open **Details → Extension options**.
4. Paste the same `APP_SECURITY_TOKEN` into **API Security Token** and click **Save Token**. Look for `Token saved successfully.` The Gemini key stays on the backend.
5. Refresh Gmail. Open one short test message and click **Reply → AI Reply**. Check that a draft appears in the intended reply box. Review it or discard it. The extension never clicks **Send**.

Keep the unpacked folder in place. After editing its files, click **Reload** on the extension card and refresh Gmail. See [Chrome’s installation guide](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world).

### 7. Troubleshooting and limits

| Symptom | What to check |
|---|---|
| Startup fails | Check JDK 21, all three variables in the process you launched, token length and whether port 8080 is already in use. |
| `401 Unauthorized` | Check the token in Postman or Chrome against the backend value. Save it again after a rotation. |
| `429 Too Many Requests` | Wait 60 seconds. Each backend instance allows 10 authenticated requests per 60-second window, shared across callers. Restarting it resets the count. |
| `500 Internal Server Error` | Inspect the terminal or Render logs. Check the full Gemini endpoint, key, model access and quota. |
| `Failed to fetch` | Verify the API is running, test the POST again and compare both extension URLs with step 6. |
| Missing button or wrong draft | Close other drafts, open one message, reload the extension and refresh Gmail. The script uses the first matching Gmail elements, so multiple open messages can confuse it. |
| `Invalid email content` | Try a short message. The extension checks for nonblank text and a JavaScript `length` of at most 20,000. |

The extension requests a professional tone. Direct API clients can pass `tone` in the JSON body. Chrome saves the backend token in `chrome.storage.local` in your profile. Treat the token as sensitive and replace it if exposed. The shared token and in-memory limit do not provide separate accounts or per-user quotas. Only process email you have permission to share with the backend and Gemini.

[हिंदी में पढ़ें](#setup-hi) · [Source files](#source-files)

---

<a name="setup-hi"></a>

## हिंदी

### 1. तय करें कि बैकएंड कहाँ चलाना है

इस रिपॉज़िटरी में Java 21 से बना Spring Boot API और Chrome एक्सटेंशन दोनों मिलते हैं। आपको अपनी Gemini API कुंजी और बैकएंड के लिए एक अलग टोकन बनाना होगा। दोनों तरीकों में एक्सटेंशन आपके कंप्यूटर पर Chrome में चलता है।

| एक विकल्प चुनें | क्या चाहिए | कब चुनें |
|---|---|---|
| [अपने कंप्यूटर पर](#local-hi) | [JDK 21](https://adoptium.net/temurin/releases/?version=21) और इंटरनेट | पहली बार आज़माने के लिए। जब तक आप **AI Reply** इस्तेमाल करें, बैकएंड चालू रखें। |
| [Render पर](#render-hi) | [Render खाता](https://dashboard.render.com/) | अगर आप अपने कंप्यूटर पर Java चलाए बिना API इस्तेमाल करना चाहते हैं। Render रिपॉज़िटरी में मौजूद Dockerfile से बैकएंड बनाता है। |

दोनों विकल्पों के लिए [Chrome](https://www.google.com/chrome/), Gmail और Gemini API की सुविधा चाहिए। पहले चरण 2 और 3 पूरे करें। फिर **4A या 4B में से एक** चुनें। अगर आप सिर्फ़ API की जाँच करना चाहते हैं, तो चरण 5 तक के निर्देश काफ़ी हैं।

### 2. कोड डाउनलोड करें

अगर [Git](https://git-scm.com/downloads) इंस्टॉल है, तो टर्मिनल में ये कमांड चलाएँ।

```bash
git clone https://github.com/SangaTharun/email-reply-backend.git
cd email-reply-backend
```

आप GitHub पर **Code → Download ZIP** चुनकर भी फ़ाइलें डाउनलोड कर सकते हैं। ZIP निकालने के बाद वह फ़ोल्डर खोलें जिसमें `pom.xml` है। उसी में [chrome-extension/](./chrome-extension/) फ़ोल्डर भी है। सेटअप के लिए GitHub पर कुछ भी पुश करने की ज़रूरत नहीं है।

### 3. बैकएंड की सेटिंग्स तैयार करें

| वेरिएबल | इसकी वैल्यू कहाँ से मिलेगी | कहाँ इस्तेमाल करें |
|---|---|---|
| `GEMINI_API_KEY` | [Google AI Studio](https://aistudio.google.com/apikey) में अपनी API कुंजी बनाएँ। | सिर्फ़ बैकएंड में |
| `GEMINI_API_URL` | नीचे दिया गया पूरा URL कॉपी करें। अंत में `:generateContent` ज़रूर रखें। | सिर्फ़ बैकएंड में |
| `APP_SECURITY_TOKEN` | पासवर्ड मैनेजर से 64 अक्षरों और अंकों का रैंडम टोकन बनाएँ। इसकी लंबाई कम से कम 32 होनी चाहिए। | बैकएंड, API की जाँच और Chrome सेटिंग्स में |

```text
https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent
```

अपने प्रोजेक्ट के लिए [उपलब्ध मॉडल](https://ai.google.dev/gemini-api/docs/models) और [शुल्क](https://ai.google.dev/gemini-api/docs/pricing) देख लें। दूसरा मॉडल चुनने पर URL में सिर्फ़ `gemini-3.5-flash-lite` की जगह उस मॉडल की ID डालें। मॉडल में [generateContent](https://ai.google.dev/api/generate-content) की सुविधा होनी चाहिए।

[application.properties](./src/main/resources/application.properties) में तीनों वेरिएबल पहले से जुड़े हैं। `PORT` सेट करना वैकल्पिक है। अपने कंप्यूटर पर डिफ़ॉल्ट पोर्ट `8080` है। Render खुद पोर्ट देता है। API कुंजी और टोकन को कोड, Git, साझा Postman कलेक्शन या स्क्रीनशॉट में शामिल न करें।

<details>
<summary>वैकल्पिक — Windows PowerShell से बैकएंड टोकन बनाएँ</summary>

इसे ऐसी विंडो में एक बार चलाएँ जिसे सिर्फ़ आप देख सकें। जो टोकन दिखे, उसे सुरक्षित रखें। बाद में यही टोकन बैकएंड और Chrome में डालना होगा। यह कमांड सिर्फ़ टोकन बनाती है।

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

</details>

<a name="local-hi"></a>

### 4A. अपने कंप्यूटर पर बैकएंड चलाएँ

`java -version` चलाकर देखें कि Java 21 मिल रहा है। नीचे दिए गए तरीकों में से **सिर्फ़ एक** चुनें। पहली बार चलने पर [Maven Wrapper](https://maven.apache.org/wrapper/) खुद Maven डाउनलोड कर लेता है।

**[IntelliJ IDEA](https://www.jetbrains.com/idea/)**

1. `pom.xml` वाला फ़ोल्डर खोलें। प्रोजेक्ट का SDK **JDK 21** चुनें और Maven इम्पोर्ट पूरा होने दें।
2. [EmailReplyApplication.java](./src/main/java/com/email/email_reply/EmailReplyApplication.java) खोलें। उसके `main` मेथड के लिए रन कॉन्फ़िगरेशन बनाएँ या **Run → Edit Configurations** में मौजूदा कॉन्फ़िगरेशन चुनें।
3. **Environment variables** में चरण 3 के तीनों नाम और उनकी वैल्यू डालें। इस कॉन्फ़िगरेशन को निजी रखें। सेव करके ऐप एक बार चलाएँ।
4. ऐप चालू रखें और [चरण 5](#test-hi) पर जाएँ। IntelliJ की ये सेटिंग्स अलग टर्मिनल में अपने आप लागू नहीं होतीं।

<details>
<summary>Windows PowerShell — प्रोजेक्ट फ़ोल्डर में चलाएँ</summary>

पहले Gemini API कुंजी और फिर अपना बैकएंड टोकन डालें। टाइप करते समय दोनों स्क्रीन पर नहीं दिखेंगे। सभी कमांड एक ही विंडो में चलाएँ।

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

</details>

<details>
<summary>macOS या Linux — प्रोजेक्ट फ़ोल्डर में Bash से चलाएँ</summary>

अगर आप कोई दूसरा शेल इस्तेमाल करते हैं, तो पहले `bash` चलाएँ। पूछे जाने पर चरण 3 में तैयार की गई वैल्यू डालें।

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

</details>

लॉग में `Started EmailReplyApplication` दिखने तक इंतज़ार करें। बैकएंड चालू रखें और [API की जाँच करें](#test-hi)। अगर आपने टर्मिनल से ऐप चलाया है, तो काम पूरा होने पर **Ctrl+C** से उसे रोकें और टर्मिनल बंद करें।

<a name="render-hi"></a>

### 4B. Render पर बैकएंड चलाएँ

1. [Render Dashboard](https://dashboard.render.com/) में **New → Web Service** चुनें।
2. **Public Git Repository** में `https://github.com/SangaTharun/email-reply-backend` डालें। अगर आप अपने बदलाव डिप्लॉय करना चाहते हैं, तो अपना फ़ोर्क कनेक्ट करें।
3. इस रिपॉज़िटरी के लिए `main` ब्रांच चुनें। रनटाइम में **Docker** चुनें। [Dockerfile](./Dockerfile) पहले से मुख्य फ़ोल्डर में है। **Root Directory** खाली छोड़ें।
4. **Environment** में चरण 3 के तीनों वेरिएबल डालें। प्लान और उसका शुल्क जाँचें। फिर डिप्लॉय करें और स्टेटस **Live** होने दें।
5. Render पर दिखने वाला पूरा HTTPS पता कॉपी करें। आगे दिए गए उदाहरणों में `YOUR-SERVICE-NAME.onrender.com` की जगह अपनी सर्विस का होस्टनेम डालें।

Render पर API चलती है। एक्सटेंशन को अपने कंप्यूटर पर Chrome में लोड करना होगा। मदद के लिए [Render Web Services](https://render.com/docs/web-services) और [Docker से डिप्लॉय करने के निर्देश](https://render.com/docs/docker) देखें।

<a name="test-hi"></a>

### 5. Gmail खोलने से पहले API की जाँच करें

[Postman](https://www.postman.com/downloads/) जैसे किसी API क्लाइंट में एक **POST** रिक्वेस्ट बनाएँ। टोकन डालने से पहले जाँचें कि URL आपके अपने बैकएंड का है।

| बैकएंड | रिक्वेस्ट का URL |
|---|---|
| अपने कंप्यूटर पर | `http://localhost:8080/api/email/generate` |
| Render पर | `https://YOUR-SERVICE-NAME.onrender.com/api/email/generate` |

1. **Headers** में `Content-Type` की वैल्यू `application/json` रखें। `X-API-Key` में अपने `APP_SECURITY_TOKEN` की **वास्तविक वैल्यू** डालें। इसे निजी रखें।
2. **Body → raw → JSON** चुनें और नीचे दिया गया उदाहरण पेस्ट करें।
3. Postman में **Send** पर क्लिक करें। इस जाँच में Gemini का कोटा इस्तेमाल हो सकता है।

```json
{
  "emailContent": "Can we move our practice session to Friday at 3 pm?",
  "tone": "professional"
}
```

**सही नतीजा** — `200 OK` के साथ सादे टेक्स्ट में जवाब मिलेगा। हर बार शब्द अलग हो सकते हैं। इस API का कोई होम पेज नहीं है, इसलिए `/` पर `404` आ सकता है। जाँच के लिए ऊपर दी गई POST रिक्वेस्ट इस्तेमाल करें।

टोकन की जाँच के लिए `X-API-Key` हेडर को बंद करके फिर से रिक्वेस्ट भेजें। अब `401 Unauthorized` मिलना चाहिए। अगली रिक्वेस्ट से पहले हेडर दोबारा चालू कर दें।

<details>
<summary>वैकल्पिक — Postman के बिना लोकल API की जाँच करें</summary>

सर्वर को पोर्ट 8080 पर चालू रखें। दूसरा टर्मिनल खोलें और नीचे दिए गए तरीकों में से एक चुनें। पूछे जाने पर अपना बैकएंड टोकन डालें।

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

</details>

### 6. Chrome एक्सटेंशन को बैकएंड से जोड़ें

[chrome-extension/](./chrome-extension/) फ़ोल्डर में नीचे दी गई दोनों फ़ाइलें खोलें। अपनी सेटिंग के हिसाब से **एक पंक्ति** चुनें और दोनों फ़ाइलों में पहले से मौजूद URL बदलें। Gmail की `matches` सेटिंग वैसी ही रखें।

| बैकएंड | [background.js](./chrome-extension/background.js) में `API_URL` | [manifest.json](./chrome-extension/manifest.json) में `host_permissions` की एंट्री |
|---|---|---|
| अपने कंप्यूटर पर | `http://localhost:8080/api/email/generate` | `http://localhost:8080/*` |
| Render पर | `https://YOUR-SERVICE-NAME.onrender.com/api/email/generate` | `https://YOUR-SERVICE-NAME.onrender.com/*` |

अगर आपने लोकल पोर्ट बदला है, तो दोनों फ़ाइलों और Postman के URL में भी पोर्ट बदलें। Render का इस्तेमाल करते समय टोकन डालने से पहले जाँचें कि दोनों फ़ाइलों में आपकी ही सर्विस का होस्टनेम है।

1. Chrome में `chrome://extensions` खोलें और **Developer mode** चालू करें।
2. **Load unpacked** पर क्लिक करें। `chrome-extension` फ़ोल्डर चुनें जिसमें `manifest.json` है।
3. **Email Writer Assistant** ढूँढें और **Details → Extension options** खोलें।
4. **API Security Token** में वही `APP_SECURITY_TOKEN` डालें जो बैकएंड में है। **Save Token** दबाएँ। स्क्रीन पर `Token saved successfully.` दिखेगा। Gemini API कुंजी सिर्फ़ बैकएंड में रखें।
5. Gmail रीफ़्रेश करें। जाँच के लिए एक छोटा ईमेल खोलें और **Reply → AI Reply** पर क्लिक करें। देखें कि सही ईमेल के जवाब में ड्राफ़्ट बना है। आप उसे बदल सकते हैं या हटा सकते हैं। एक्सटेंशन अपने आप ईमेल नहीं भेजता।

एक्सटेंशन का फ़ोल्डर उसी जगह रखें। फ़ाइलें बदलने के बाद Chrome में एक्सटेंशन के कार्ड पर **Reload** दबाएँ और Gmail रीफ़्रेश करें। [Chrome में एक्सटेंशन लोड करने के निर्देश](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world) भी देख सकते हैं।

### 7. आम समस्याएँ और सीमाएँ

| समस्या | क्या जाँचें |
|---|---|
| बैकएंड शुरू नहीं होता | JDK 21, ऐप चलाने वाली विंडो या कॉन्फ़िगरेशन में तीनों वेरिएबल और टोकन की लंबाई जाँचें। देखें कि पोर्ट 8080 पर कोई दूसरा ऐप तो नहीं चल रहा है। |
| `401 Unauthorized` | Postman या Chrome का टोकन बैकएंड के टोकन से मिलाएँ। टोकन बदलने के बाद नया टोकन सेव करें। |
| `429 Too Many Requests` | 60 सेकंड रुकें। बैकएंड के हर इंस्टेंस पर सभी उपयोगकर्ताओं को मिलाकर 60 सेकंड में सही टोकन वाली 10 रिक्वेस्ट की सीमा है। रीस्टार्ट पर गिनती फिर से शुरू होती है। |
| `500 Internal Server Error` | टर्मिनल या Render के लॉग देखें। Gemini का पूरा URL, API कुंजी, मॉडल की उपलब्धता और कोटा जाँचें। |
| `Failed to fetch` | बैकएंड चालू है या नहीं, जाँचें। POST रिक्वेस्ट दोबारा आज़माएँ और दोनों फ़ाइलों के URL चरण 6 से मिलाएँ। |
| बटन नहीं दिखता या ड्राफ़्ट गलत जगह बनता है | बाकी ड्राफ़्ट बंद करें और एक ही संदेश खोलें। एक्सटेंशन रीलोड करें और Gmail रीफ़्रेश करें। कई संदेश खुले हों तो स्क्रिप्ट गलत संदेश या ड्राफ़्ट चुन सकती है। |
| `Invalid email content` | छोटा संदेश आज़माएँ। टेक्स्ट खाली नहीं होना चाहिए और उसकी JavaScript `length` 20,000 तक हो सकती है। |

एक्सटेंशन पेशेवर भाषा में जवाब माँगता है। सीधे API का इस्तेमाल करते समय JSON में `tone` दे सकते हैं। Chrome टोकन को आपकी प्रोफ़ाइल में `chrome.storage.local` में रखता है। अगर टोकन किसी और को मिल जाए, तो उसे बदलें। सभी उपयोगकर्ताओं के लिए एक ही टोकन और हर इंस्टेंस पर एक साझा सीमा है। सिर्फ़ वे ईमेल इस्तेमाल करें जिन्हें बैकएंड और Gemini के साथ साझा करने की अनुमति है।

[Read in English](#setup-en) · [सोर्स फ़ाइलें](#source-files)

---

<a name="source-files"></a>

## Source files / सोर्स फ़ाइलें

| File | Role | काम |
|---|---|---|
| [content.js](./chrome-extension/content.js) | Adds the Gmail button, reads the message and inserts the draft | बटन दिखाता है, संदेश पढ़ता है और ड्राफ़्ट भरता है |
| [background.js](./chrome-extension/background.js) | Sends the POST request with the backend token | टोकन के साथ API को रिक्वेस्ट भेजता है |
| [manifest.json](./chrome-extension/manifest.json) | Declares Gmail access, backend permissions and extension scripts | Gmail, बैकएंड और स्क्रिप्ट की सेटिंग्स |
| [options.html](./chrome-extension/options.html) · [options.js](./chrome-extension/options.js) | Displays settings and saves the backend token | सेटिंग्स दिखाता है और टोकन सेव करता है |
| [EmailGeneratorController.java](./src/main/java/com/email/email_reply/app/EmailGeneratorController.java) | Receives the POST and returns plain text | रिक्वेस्ट लेता है और सादे टेक्स्ट में जवाब देता है |
| [EmailRequest.java](./src/main/java/com/email/email_reply/app/EmailRequest.java) | Defines `emailContent` and `tone` | रिक्वेस्ट के फ़ील्ड तय करता है |
| [ApiSecurityFilter.java](./src/main/java/com/email/email_reply/app/ApiSecurityFilter.java) | Checks the token and counts requests | टोकन की जाँच करता है और रिक्वेस्ट गिनता है |
| [EmailGeneratorService.java](./src/main/java/com/email/email_reply/app/EmailGeneratorService.java) | Builds the prompt and calls Gemini | निर्देश तैयार करता है और Gemini से जवाब लेता है |

### Developer resources / डेवलपर के लिए उपयोगी लिंक

[Java](https://dev.java/learn/) · [Spring REST](https://spring.io/guides/gs/rest-service) · [Gemini API](https://ai.google.dev/gemini-api/docs) · [Chrome extensions](https://developer.chrome.com/docs/extensions/) · [Render environment variables](https://render.com/docs/configure-environment-variables) · [Git](https://git-scm.com/doc)

### Contributing / योगदान

For bug reports and pull requests, include the setup you used, steps to reproduce, and expected and actual results. Replace email text with a fictional example. Remove keys, tokens and personal details from logs and screenshots.

बग रिपोर्ट या पुल रिक्वेस्ट में अपना सेटअप, समस्या दोहराने के चरण, अपेक्षित नतीजा और असल में क्या हुआ, यह लिखें। असली ईमेल की जगह काल्पनिक उदाहरण दें। लॉग और स्क्रीनशॉट से कुंजियाँ, टोकन और निजी जानकारी हटा दें।

### License / लाइसेंस

This repository currently has no `LICENSE` file.  
इस रिपॉज़िटरी में फ़िलहाल `LICENSE` फ़ाइल नहीं है।
