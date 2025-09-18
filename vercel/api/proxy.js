// api/proxy.js

export default async function handler(req, res) {
  const targetUrl = 'http://165.232.32.186/coldplay';

  try {
    // Forward the HTTP method, headers, and body (if present)
    const response = await fetch(targetUrl, {
      method: req.method,
      headers: {
        ...req.headers,
        host: '165.232.32.186', // Replace host to avoid issues
      },
      body: req.method !== 'GET' && req.method !== 'HEAD' ? JSON.stringify(req.body) : undefined,
    });

    // Get response from your server
    const data = await response.text();

    // Forward status and response
    res.status(response.status).send(data);
  } catch (error) {
    console.error('Proxy error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}