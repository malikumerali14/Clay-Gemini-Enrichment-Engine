import express from 'express';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());


const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.get('/', (req, res) => res.send('GTM Webhook Engine Online'));

app.post('/api/enrich-lead', async (req, res) => {
  try {
    const { companyName, companyDomain, jobTitle, employeeCount, industry } = req.body;

    console.log(`Processing Lead: ${companyName} (${companyDomain})`);


    const leadSchema = {
      type: Type.OBJECT,
      properties: {
        icp_score: {
          type: Type.INTEGER,
          description: 'Integer between 0 and 100 based on fit for mid-market B2B SaaS software',
        },
        lead_tier: {
          type: Type.STRING,
          enum: ['Enterprise', 'Mid-Market', 'SMB'],
        },
        icebreaker: {
          type: Type.STRING,
          description: 'A personalized 1-sentence sales opener for a VP/Director outreach',
        },
        rationale: {
          type: Type.STRING,
          description: 'A concise 1-sentence reason for the score',
        },
      },
      required: ['icp_score', 'lead_tier', 'icebreaker', 'rationale'],
    };

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: `Company: ${companyName}, Domain: ${companyDomain}, Headcount: ${employeeCount}, Title: ${jobTitle}, Industry: ${industry}`,
      config: {
        systemInstruction: `You are a B2B Revenue Operations (RevOps) AI Specialist. Analyze prospect data and assess fit for mid-market B2B SaaS software.`,
        responseMimeType: 'application/json',
        responseSchema: leadSchema,
      },
    });

    const enrichedData = JSON.parse(response.text);
    console.log('[LOG] Enrichment Result:', enrichedData);

    
    return res.status(200).json(enrichedData);

  } catch (error) {
    console.error('[ERROR] Webhook Processing Failed:', error.message);
    return res.status(500).json({ error: 'Failed to enrich lead payload' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Webhook Server listening on port ${PORT}`));