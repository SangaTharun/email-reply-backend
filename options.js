
const tokenInput = document.getElementById("apiToken");
const saveButton = document.getElementById("saveButton");
const statusText = document.getElementById("status");

chrome.storage.local.get("apiToken").then(({ apiToken }) => {
    if (apiToken) {
        statusText.textContent = "A token is already configured.";
    } else {
        statusText.textContent = "No token configured yet.";
    }
});

saveButton.addEventListener("click", async () => {
    const token = tokenInput.value.trim();

    if (token.length < 32) {
        statusText.textContent =
            "Please enter a valid token of at least 32 characters.";
        return;
    }

    try {
        await chrome.storage.local.set({
            apiToken: token
        });

        tokenInput.value = "";
        statusText.textContent = "Token saved successfully.";
    } catch (error) {
        console.error(error);
        statusText.textContent = "Failed to save token.";
    }
});
