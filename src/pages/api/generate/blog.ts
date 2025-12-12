import type { NextApiRequest, NextApiResponse } from 'next';
import { generateBlogContent } from '@/lib/openai';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: 'Method not allowed' });
  }
  try {
    const { title, keywords, tone, length } = req.body;
    const content = await generateBlogContent({ title, keywords, tone, length });
    res.status(200).json({ content });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}


