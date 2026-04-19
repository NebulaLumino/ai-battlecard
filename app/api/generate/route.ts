import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' });

export async function POST(req: NextRequest) {
  try {
    const { company, competitor, compType, audience, sector, yourStrengths, competitorStrengths } = await req.json();
    const myStrengths = yourStrengths ? yourStrengths.split('\n').filter(Boolean) : [];
    const compStrengths = competitorStrengths ? competitorStrengths.split('\n').filter(Boolean) : [];

    const prompt = `You are a senior competitive intelligence analyst and sales enablement specialist.

Generate a comprehensive Competitive Intelligence Briefing and Battlecard for ${company} vs ${competitor}.

**Context:**
- Your Company: ${company}
- Competitor: ${competitor}
- Competitor Type: ${compType}
- Target Audience: ${audience}
- Industry: ${sector}
- Your Strengths: ${myStrengths.length > 0 ? myStrengths.map((s: string) => `• ${s}`).join('\n') : 'General strong market position'}
- Competitor's Known Strengths: ${compStrengths.length > 0 ? compStrengths.map((s: string) => `• ${s}`).join('\n') : 'Strong brand, established market presence'}

Generate a complete competitive intelligence document containing:

## 1. EXECUTIVE COMPETITIVE BRIEF
High-level competitive landscape overview for ${audience} buyers in ${sector}.

## 2. COMPETITOR PROFILE: ${competitor.toUpperCase()}
### Company Overview
- Market position and estimated market share
- Funding / financial status (if known)
- Key customers and target segments
- Leadership and company trajectory

### Product Overview
- Core product offering
- Key features and differentiation
- Technology stack and architecture
- Pricing model and structure

### Competitive Strengths
Detailed analysis of ${competitor}'s advantages with specific talking points for each.

### Competitive Weaknesses / Vulnerabilities
Honest assessment of gaps with evidence-based reasoning.

## 3. BATTLECARD: ${company.toUpperCase()} vs ${competitor.toUpperCase()}

### WIN THEM OVER (Your Advantages)
For each of your strengths:
- The talking point / objection response
- Evidence / proof points to cite
- Sample language to use
- "Magic phrase" or proof statement

### HANDLE THE COMPETITION (Counter-Arguments)
For each competitor strength:
- How to reframe or neutralize it
- Proof points that counter it
- Questions to ask to expose weakness
- Language to use

## 4. ${audience.toUpperCase()} OBJECTION HANDLING
Specific objections from ${audience} buyers and how to handle:
| Objection | Response Strategy | Proof Point | Closing Line |

## 5. COMPETITIVE LANDSCAPE MAP
| Dimension | ${company} | ${competitor} | Winner |
Positioning: Who wins on each dimension and why.

## 6. SALES PLAYBOOK NOTES
- First call talking points
- Competitive landmines to plant
- Land-and-expand opportunities
- Questions to disqualify ${competitor}

Format as a practical, sales-ready document with clear sections, tables, and actionable language.`;

    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 2000,
      temperature: 0.7,
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
