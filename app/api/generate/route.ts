import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini API
const apiKey = process.env.GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export async function POST(request: NextRequest) {
    try {
        const { task, userInput, projectId, systemPrompt } = await request.json();

        if (!task || !userInput || !projectId) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        // Use provided systemPrompt or fallback (client should always send it)
        if (!systemPrompt) {
            return NextResponse.json({ error: 'System prompt is required' }, { status: 400 });
        }

        // Mock response if no API key (for demo purposes)
        if (!genAI) {
            console.warn('GEMINI_API_KEY not set, returning mock response');
            await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate delay
            return NextResponse.json({
                content: `# Mock Response for ${task}\n\nThis is a mock response because the **GEMINI_API_KEY** environment variable is not set.\n\nTo use real AI generation, please add your API key to .env.local.\n\n## Demo Content\nBased on your input: "${userInput}"\n\n- Point 1\n- Point 2\n- Point 3`
            });
        }

        const model = genAI.getGenerativeModel({ model: 'gemini-flash-latest' });

        const fullPrompt = `${systemPrompt}\n\nInput del usuario:\n${userInput}`;

        const result = await model.generateContent(fullPrompt);
        const response = await result.response;
        const text = response.text();

        return NextResponse.json({ content: text });

    } catch (error) {
        console.error('Error generating content:', error);
        return NextResponse.json({
            error: 'Failed to generate content',
            details: error instanceof Error ? error.message : String(error)
        }, { status: 500 });
    }
}
