const fs = require('node:fs');
const path = require('node:path');
const site = 'dist';
fs.rmSync(site,{recursive:true,force:true});
fs.mkdirSync(path.join(site,'vendor'),{recursive:true});
for (const file of ['index.html','sw.js','sitemap.xml','robots.txt']) fs.copyFileSync(file,path.join(site,file));
// Publish every canonical PDFForge guide listed in the sitemap.
// Copy each guide's HTML only; never copy arbitrary directories or private files.
const sitemap = fs.readFileSync('sitemap.xml','utf8');
for (const match of sitemap.matchAll(/<loc>https:\/\/pdfforge\.pixelforgestudio\.space\/([a-z0-9-]+)\/<\/loc>/g)) {
 const slug = match[1];
 const guide = path.join(slug,'index.html');
 if (!fs.existsSync(guide)) throw new Error('Missing guide listed in sitemap: '+guide);
 fs.mkdirSync(path.join(site,slug),{recursive:true});
 fs.copyFileSync(guide,path.join(site,guide));
}
for (const [src,dst] of [['pdf-lib/dist/pdf-lib.min.js','pdf-lib.min.js'],['pdfjs-dist/build/pdf.min.js','pdf.min.js'],['pdfjs-dist/build/pdf.worker.min.js','pdf.worker.min.js'],['jszip/dist/jszip.min.js','jszip.min.js']]) fs.copyFileSync(require.resolve(src),path.join(site,'vendor',dst));
const pdfjsRoot=path.dirname(require.resolve('pdfjs-dist/package.json'));
for (const dir of ['cmaps','standard_fonts']) fs.cpSync(path.join(pdfjsRoot,dir),path.join(site,'vendor',dir),{recursive:true});
for (const pkg of ['pdf-lib','pdfjs-dist','jszip']) {
 const root=path.dirname(require.resolve(pkg+'/package.json'));
 for(const file of fs.readdirSync(root).filter(f=>/^licen[cs]e(?:\.|$)/i.test(f))) fs.copyFileSync(path.join(root,file),path.join(site,'vendor',pkg+'-'+file));
}
function files(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(path.join(dir,e.name)):[path.join(dir,e.name)]);}
const crypto=require('node:crypto');
const hash=crypto.createHash('sha256');
for(const file of files(site).sort()) {hash.update(file);hash.update(fs.readFileSync(file));}
const sw=path.join(site,'sw.js');
fs.writeFileSync(sw,fs.readFileSync(sw,'utf8').replace(/const CACHE=CACHE_PREFIX\+'[^']+';/, "const CACHE=CACHE_PREFIX+'"+hash.digest('hex').slice(0,16)+"';"));
const manifest=['./',...files(site).filter(f=>!f.endsWith('/sw.js')).map(f=>'./'+path.relative(site,f).split(path.sep).join('/').replace(/\/index\.html$/, '/'))];
fs.writeFileSync(path.join(site,'precache.json'),JSON.stringify(manifest));
console.log('Prepared',manifest.length,'offline assets.');

// Publish IndexNow ownership proof without adding it to the offline cache.
fs.copyFileSync('0961ca2b7b2231e8414c3c4ca7d66925.txt',path.join(site,'0961ca2b7b2231e8414c3c4ca7d66925.txt'));

// An unknown URL must return 404 on Cloudflare Pages, not the SPA homepage.
fs.writeFileSync(path.join(site,'404.html'), '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | PDFForge</title></head><body style="font-family:system-ui;max-width:38rem;margin:4rem auto;padding:1rem"><h1>Page not found</h1><p>This address is not a PDFForge tool or guide.</p><p><a href="https://pdfforge.pixelforgestudio.space/">Back to PDFForge</a></p></body></html>');
