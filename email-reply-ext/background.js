
const API_URL =
  "https://email-reply-backend-jle6.onrender.com/api/email/generate";

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type !== "GENERATE_REPLY") {
    return false;
  }

  if (
    sender.id !== chrome.runtime.id ||
    !sender.url?.startsWith("https://mail.google.com/")
  ) {
    sendResponse({ success: false, error: "Unauthorized sender" });
    return false;
  }

  (async () => {
    try {
      const { apiToken } = await chrome.storage.local.get("apiToken");

      if (!apiToken) {
        throw new Error(
          "API token not configured. Open the extension settings."
        );
      }

      if (
        typeof message.emailContent !== "string" ||
        !message.emailContent.trim() ||
        message.emailContent.length > 20000
      ) {
        throw new Error("Invalid email content");
      }

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-API-Key": apiToken
        },
        body: JSON.stringify({
          emailContent: message.emailContent,
          tone: "professional"
        })
      });

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error("Invalid API token. Check extension settings.");
        }
        if (response.status === 429) {
          throw new Error("Rate limit reached. Please try again later.");
        }
        throw new Error(`Backend returned HTTP ${response.status}`);
      }

      const reply = await response.text();

      sendResponse({ success: true, reply });
    } catch (error) {
      sendResponse({
        success: false,
        error: error.message || "Unknown error"
      });
    }
  })();

  return true;
});
