const INDUSTRY_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    note: { type: 'string' },
    risks: { type: 'array', items: { type: 'string' }, maxItems: 3 },
    angles: { type: 'array', items: { type: 'string' }, maxItems: 3 },
  },
  required: ['note', 'risks', 'angles'],
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Chỉ hỗ trợ POST' });
    return;
  }
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) {
    res.status(503).json({ error: 'Chưa cấu hình API để phân tích ngành Other' });
    return;
  }
  const industry = String(req.body && req.body.industry || '').trim();
  if (industry.length < 2 || industry.length > 120) {
    res.status(400).json({ error: 'Tên ngành phải có từ 2 đến 120 ký tự' });
    return;
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': key,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: process.env.CLAUDE_MODEL || 'claude-haiku-4-5',
        max_tokens: 700,
        output_config: { format: { type: 'json_schema', schema: INDUSTRY_SCHEMA } },
        messages: [{
          role: 'user',
          content: `Phân tích ngành "${industry}" để hỗ trợ một BD trình bày proposal SEO tại Việt Nam. ` +
            'Viết note 1–2 câu về hành vi tìm kiếm và ưu tiên SEO; tối đa 3 rủi ro cần tránh; tối đa 3 góc trình bày có giá trị. Không bịa case, KPI hoặc số liệu.',
        }],
      }),
      signal: AbortSignal.timeout(15000),
    });
    const data = await response.json();
    if (!response.ok) {
      res.status(502).json({ error: 'Không thể phân tích ngành Other' });
      return;
    }
    const block = (data.content || []).find((item) => item.type === 'text');
    if (!block) {
      res.status(502).json({ error: 'API không trả về phân tích ngành' });
      return;
    }
    res.status(200).json(JSON.parse(block.text));
  } catch (error) {
    const timeout = error && error.name === 'TimeoutError';
    res.status(timeout ? 504 : 500).json({ error: timeout ? 'API phân tích ngành quá thời gian' : 'Lỗi phân tích ngành' });
  }
}
