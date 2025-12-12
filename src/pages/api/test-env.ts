import { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const envStatus = {
    OPENAI_API_KEY: {
      exists: !!process.env.OPENAI_API_KEY,
      startsWithSk: process.env.OPENAI_API_KEY?.startsWith('sk-') || false,
      length: process.env.OPENAI_API_KEY?.length || 0,
      first10: process.env.OPENAI_API_KEY?.substring(0, 10) || 'N/A'
    },
    NODE_ENV: process.env.NODE_ENV,
    allEnvKeys: Object.keys(process.env).filter(key =>
      key.includes('OPENAI') || key.includes('SUPABASE') || key.includes('NEXT')
    )
  };

  res.status(200).json(envStatus);
}
