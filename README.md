# AUREN Risk Tool for Vercel AI SDK

A plug-and-play tool for integrating the AUREN Risk API into any AI agent built with the Vercel AI SDK. 

## Installation
```bash
npm install auren-vercel-ai-tool ai zod
```

## Usage
```typescript
import { generateText } from 'ai';
import { openai } from '@ai-sdk/openai';
import { aurenRiskTool } from 'auren-vercel-ai-tool';

async function analyzePortfolio() {
  const { text } = await generateText({
    model: openai('gpt-4o'),
    prompt: 'Evaluate the risk for a portfolio with 40% NVDA, 30% AAPL, and 30% MSFT over a 2y period.',
    tools: { aurenRisk: aurenRiskTool },
    maxSteps: 2,
  });
  console.log(text);
}
analyzePortfolio();
```
