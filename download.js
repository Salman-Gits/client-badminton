import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const urls = [
  'https://kg-website-three.vercel.app/static/media/anniversary.2998045ec1a55a5a7010.jpeg',
  'https://kg-website-three.vercel.app/static/media/ad-2.eb9c261278d9abe225fa.jpeg',
  'https://kg-website-three.vercel.app/static/media/ad-video2.81be1fc65a39dded86f4.mp4',
  'https://kg-website-three.vercel.app/static/media/ad-1.cf922dcbdd9a10feaa3a.jpg',
  'https://kg-website-three.vercel.app/static/media/quotes-5.1e3db7d63c9d2a818448.jpg',
  'https://kg-website-three.vercel.app/static/media/quotes-1.eb30cfad91d8ac73f6ee.jpeg',
  'https://kg-website-three.vercel.app/static/media/quotes-6.def4b146852df114fe76.webp',
  'https://kg-website-three.vercel.app/static/media/quotes-3.b3a5f050edf6d1e0fdc9.jpg'
];

const dir = path.join(__dirname, 'public', 'assets');
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

urls.forEach(url => {
  const filename = url.split('/').pop();
  const dest = path.join(dir, filename);
  const file = fs.createWriteStream(dest);
  
  https.get(url, function(response) {
    response.pipe(file);
    file.on('finish', function() {
      file.close();  
      console.log('Downloaded ' + filename);
    });
  }).on('error', function(err) {
    fs.unlink(dest); 
    console.error('Error downloading ' + filename + ': ' + err.message);
  });
});
