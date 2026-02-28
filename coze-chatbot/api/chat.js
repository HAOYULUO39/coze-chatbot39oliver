// api/chat.js
import axios from 'axios';

export default async function handler(req, res) {
  // 只允许 POST 请求
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // 从 Vercel 环境变量获取 COZE token
    const cozeToken = process.env.COZE_PAT;
    
    if (!cozeToken) {
      console.error('COZE_PAT environment variable is not set');
      return res.status(500).json({ error: 'Server configuration error' });
    }

    // 转发请求到你的 COZE API
    const response = await axios.post(
      'https://s4q7bmxxxd.coze.site/stream_run',
      req.body,
      {
        headers: {
          'Authorization': `Bearer ${cozeToken}`,
          'Content-Type': 'application/json'
        },
        timeout: 30000
      }
    );

    // 返回 COZE API 的响应
    res.status(response.status).json(response.data);
    
  } catch (error) {
    console.error('COZE API Error:', error.response?.data || error.message);
    
    if (error.response) {
      // COZE API 返回了错误，透传状态码和错误信息
      res.status(error.response.status).json(error.response.data);
    } else {
      // 网络或其他错误
      res.status(500).json({ 
        error: '智能体服务暂时不可用，请稍后再试' 
      });
    }
  }
}