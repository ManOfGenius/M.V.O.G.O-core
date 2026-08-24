export default function handler(req: any, res: any) {
  res.status(200).json({
    status: "ok",
    version: "5.1",
    framework: "M.V.O.G.O. Core (Vercel Serverless)",
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
}
