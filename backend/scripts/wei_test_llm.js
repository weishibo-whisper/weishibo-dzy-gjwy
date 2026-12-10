/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const weiPath = require('node:path');
const weiDotenv = require('dotenv');

weiDotenv.config({ path: weiPath.join(__dirname, '..', '.env') });

async function weiMain() {
  const weiBaseUrl = String(process.env.LLM_BASE_URL || '').replace(/\/$/, '');
  const weiApiKey = process.env.LLM_API_KEY || '';
  const weiModel = process.env.LLM_MODEL || '';
  if (!weiBaseUrl || !weiApiKey || !weiModel) {
    throw new Error('LLM 配置不完整');
  }

  const weiResponse = await fetch(`${weiBaseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${weiApiKey}`
    },
    body: JSON.stringify({
      model: weiModel,
      temperature: 0,
      max_tokens: 20,
      messages: [
        {
          role: 'user',
          content: '只回复四个字：连接成功'
        }
      ]
    })
  });

  const weiText = await weiResponse.text();
  if (!weiResponse.ok) {
    throw new Error(`LLM HTTP ${weiResponse.status}: ${weiText.slice(0, 200)}`);
  }
  const weiData = JSON.parse(weiText);
  const weiContent = weiData.choices?.[0]?.message?.content || '';
  console.log(JSON.stringify({
    status: weiResponse.status,
    model: weiModel,
    contentLength: weiContent.length,
    content: weiContent.slice(0, 40)
  }, null, 2));
}

weiMain().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});

