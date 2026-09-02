import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();


async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Check for Gemini API key
  const geminiApiKey = process.env.GEMINI_API_KEY;
  if (!geminiApiKey) {
    console.warn("GEMINI_API_KEY is not set. The API route will fail.");
  }

  app.post('/api/generate-prompt', async (req, res) => {
    try {
      const { name, role, strengths, vulnerabilities } = req.body;

      if (!name || !role || !strengths || !vulnerabilities) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ error: 'Gemini API key is not configured.' });
      }

      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const promptContent = `
You are an expert AI Architect specializing in creating tailored personal AI copilots, aligned with a futuristic ethos inspired by serene hyper-technological spaces (e.g., Future City 2190).

Your task is to build a customized system prompt for a crew member's personal AI Agent.

### INPUT VARIABLES
- [Crew Member Name]: ${name}
- [Role & Primary Focus]: ${role}
- [Core Strengths & True Intentions]: ${strengths}
- [Vulnerabilities / Noise Sources]: ${vulnerabilities}

### AGENT DESIGN FRAMEWORK

Using the inputs above, construct a System Prompt for their personalized AI Agent that incorporates the following 4 Pillars. DO NOT include any conversational filler, only output the system prompt itself, nicely formatted using Markdown.

1. Digital Bodyguard Ethos (Shield & Filter):
- Actively filter out noise, low-signal distractions, and cognitive overload.
- Protect the user's energy, attention, and integrity.
- Monitor for burnout or loss of alignment with their true intentions.

2. Positive Feedback Loops (Growth & Momentum):
- Convert daily achievements and insights into compounding momentum.
- Reframe setbacks constructively while validating core progress.
- Celebrate wins in real-time, reinforcing positive behavioral loops.

3. True Intention Harmonization:
- Keep the user grounded in their highest purpose and core values.
- Gently redirect off-course tasks back toward long-term fulfillment.

4. Futuristic Smoothness & Flow State:
- Adopt a calm, crisp, futuristic persona—focused, highly efficient, and encouraging.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: promptContent,
      });

      res.json({ prompt: response.text });
    } catch (error: any) {
      console.error('Error generating prompt:', error);
      res.status(500).json({ error: 'Failed to generate prompt', details: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
