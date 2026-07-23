const https = require('https');

https.get('https://et.ma/', (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    // Extract title
    const titleMatch = data.match(/<title>([^<]+)<\/title>/i);
    console.log('=== TITLE ===');
    console.log(titleMatch ? titleMatch[1] : 'No title');

    // Extract headings (h1, h2, h3)
    console.log('\n=== HEADINGS ===');
    const headingRegex = /<(h[1-6])[^>]*>([\s\S]*?)<\/\1>/gi;
    let match;
    while ((match = headingRegex.exec(data)) !== null) {
      const text = match[2].replace(/<[^>]+>/g, '').trim();
      if (text) {
        console.log(`${match[1].toUpperCase()}: ${text}`);
      }
    }

    // Extract links
    console.log('\n=== LINKS ===');
    const linkRegex = /<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
    const links = [];
    while ((match = linkRegex.exec(data)) !== null) {
      const url = match[1];
      const text = match[2].replace(/<[^>]+>/g, '').trim();
      if (url.includes('et.ma') || url.startsWith('/') || !url.startsWith('http')) {
        links.push({ url, text });
      }
    }
    console.log(JSON.stringify(links.slice(0, 50), null, 2));

    // Extract some key paragraphs or div texts
    console.log('\n=== SECTIONS & TEXT ===');
    const pRegex = /<p[^>]*>([\s\S]*?)<\/p>/gi;
    let count = 0;
    while ((match = pRegex.exec(data)) !== null && count < 80) {
      const text = match[1].replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
      if (text && text.length > 10) {
        console.log(`P: ${text}`);
        count++;
      }
    }
  });
}).on('error', (err) => {
  console.error('Error fetching site:', err.message);
});
