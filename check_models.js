const { GoogleGenerativeAI } = require("@google/generative-ai");

// Access API key from environment
const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
    console.error("Error: GEMINI_API_KEY is not set in environment variables.");
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);

async function listModels() {
    try {
        // For Node.js (commonjs) we might not have listModels exposed directly on the main instance depending on version,
        // let's try the model manager if available or just check via direct call documentation.
        // Actually, in the newer SDK, we can usually just try to generate with a known fallback or use a specific method.
        // However, looking at the SDK docs, there isn't always a simple 'listModels' in the high-level client for all versions.
        // Let's try a direct REST call relative to the key if the SDK fails, but let's try a simple generation with a very safe model first.

        // Changing approach: simpler IS better. Let's try to hit the API with a direct fetch to list models.
        const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

        console.log("Fetching available models from:", url.replace(apiKey, "HIDDEN_KEY"));

        const response = await fetch(url);
        const data = await response.json();

        if (data.models) {
            console.log("\nAvailable Models:");
            data.models.forEach(m => {
                if (m.supportedGenerationMethods && m.supportedGenerationMethods.includes("generateContent")) {
                    console.log(`- ${m.name} (Supported)`);
                } else {
                    console.log(`- ${m.name} (Not for generateContent)`);
                }
            });
        } else {
            console.error("Failed to list models:", JSON.stringify(data, null, 2));
        }
    } catch (error) {
        console.error("Error fetching models:", error);
    }
}

listModels();
