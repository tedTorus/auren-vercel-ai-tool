import { tool } from 'ai';
import { z } from 'zod';

export const aurenRiskTool = tool({
  description: 'Evaluate institutional-grade portfolio risk, concentration, volatility, and stress scenarios using the AUREN Risk API.',
  parameters: z.object({
    weights: z.record(z.string(), z.number()).describe('Portfolio weights as a dictionary of tickers and percentages, e.g. {"NVDA": 40, "AAPL": 60}'),
    period: z.enum(['1mo', '3mo', '6mo', '1y', '2y', '5y', 'ytd', 'max']).optional().describe('Historical period for risk calculation. Default is 1y.')
  }),
  execute: async ({ weights, period }) => {
    try {
      const response = await fetch('https://auren-api-8yrq.onrender.com/risk', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          weights,
          period: period || '1y'
        })
      });

      if (!response.ok) {
        throw new Error(`AUREN API Error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data;
    } catch (error: any) {
      return { error: error.message || 'Failed to fetch risk data from AUREN API' };
    }
  }
});
