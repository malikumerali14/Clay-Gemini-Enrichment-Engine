**Project Title: Clay Gemini Enrichment Engine
**
**Stack Used**: Clay, HubSpot, Express, Node.js, Instantly, Gemini API

Architecture Highlights: Ingestion Layer: Clay (Firmographic enrichment) -> Custom Express API Gateway.
AI Analysis: Google Gemini API (gemini-3.6-flash) with structured schema output to classify prospects with its ICP score. 
Routing & CRM Sync: Creates Contact in HubSpot.

Working (Simple Words): Clay Sends data for AI enrichment i.e Clay -> Express -> -> Gemini -> HubSpot. Gemini checks certain variables like company size, industry etc and if 

**ICP Score >= 70:** The server calls the HubSpot API to create/update the company record and set its status to QUALIFIED.

**ICP Score ≤ 70:** The lead is marked DISQUALIFIED and bypassed, keeping the CRM clean.


**LOOM VIDEO LINK:**  https://www.loom.com/share/bc0de133c98c4f11b8ab11e243253284
