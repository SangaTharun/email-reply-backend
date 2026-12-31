
console.log("Email Writer Extension - Content Script Loaded");

function createAIButton() {
    const button = document.createElement("div");

    button.className = "T-I J-J5-Ji aoO v7 T-I-atl L3";
    button.classList.add("ai-reply-button");

    button.style.marginRight = "8px";
    button.textContent = "AI Reply";
    button.setAttribute("role", "button");
    button.setAttribute("tabindex", "0");
    button.setAttribute("data-tooltip", "Generate AI Reply");

    return button;
}

function getEmailContent() {
    const selectors = [
        ".h7",
        ".a3s.aiL",
        ".gmail_quote"
    ];

    for (const selector of selectors) {
        const content = document.querySelector(selector);

        if (content && content.innerText.trim()) {
            return content.innerText.trim();
        }
    }

    return "";
}

function findComposeToolbar() {
    const selectors = [
        ".btC",
        ".aDh",
        "[role='toolbar']",
        ".gU.Up"
    ];

    for (const selector of selectors) {
        const toolbar = document.querySelector(selector);

        if (toolbar) {
            return toolbar;
        }
    }

    return null;
}

async function generateReply(button) {
    if (button.dataset.loading === "true") return;

    try {
        button.dataset.loading = "true";
        button.textContent = "Generating...";

        const emailContent = getEmailContent();

        if (!emailContent) {
            throw new Error("No email content found.");
        }

        const result = await chrome.runtime.sendMessage({
            type: "GENERATE_REPLY",
            emailContent
        });

        if (!result || !result.success) {
            throw new Error(
                result?.error || "Failed to generate reply"
            );
        }

        const composeBox = document.querySelector(
            '[role="textbox"][g_editable="true"]'
        );

        if (!composeBox) {
            throw new Error("Gmail compose box not found.");
        }

        composeBox.focus();

        document.execCommand(
            "insertText",
            false,
            result.reply
        );

        console.log("AI Reply generated successfully");

    } catch (error) {
        console.error("AI Reply Error:", error);
        alert(error.message || "Failed to generate reply");
    } finally {
        button.textContent = "AI Reply";
        button.dataset.loading = "false";
    }
}

function injectButton() {
    const toolbar = findComposeToolbar();

    if (!toolbar) return;

    if (toolbar.querySelector(".ai-reply-button")) {
        return;
    }

    const button = createAIButton();

    button.addEventListener("click", () => {
        generateReply(button);
    });

    button.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            generateReply(button);
        }
    });

    toolbar.insertBefore(button, toolbar.firstChild);
}

const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
        const addedNodes = Array.from(mutation.addedNodes);

        const hasComposeElements = addedNodes.some(node =>
            node.nodeType === Node.ELEMENT_NODE &&
            (
                node.matches(
                    ".aDh, .btC, [role='dialog']"
                ) ||
                node.querySelector(
                    ".aDh, .btC, [role='dialog']"
                )
            )
        );

        if (hasComposeElements) {
            setTimeout(injectButton, 500);
            break;
        }
    }
});

observer.observe(document.body, {
    childList: true,
    subtree: true
});

setTimeout(injectButton, 1000);
