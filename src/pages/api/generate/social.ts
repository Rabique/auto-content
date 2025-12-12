import type { NextApiRequest, NextApiResponse } from 'next';
import { generateSocialContent } from '@/lib/openai';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: 'Method not allowed' });
  }
  try {
    const { topic, mood, platform } = req.body;
    const content = await generateSocialContent({ topic, mood, platform });
    res.status(200).json({ content });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}


