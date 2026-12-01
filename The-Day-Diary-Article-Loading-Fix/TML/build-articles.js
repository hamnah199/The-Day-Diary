// The Day Diary: lightweight static article pre-renderer for Cloudflare Pages.
// Run with: node build-articles.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const source = fs.readFileSync(path.join(__dirname, 'js/articles.js'), 'utf8');
const stopAt = source.indexOf('// Tracks whether the Supabase fetch has finished');
if (stopAt < 0) throw new Error('Could not locate article data section in js/articles.js');
const dataCode = source.slice(0, stopAt) + '\nglobalThis.__articles = DEFAULT_ARTICLES; globalThis.__u = u;';
const sandbox = { console, encodeURIComponent };
vm.createContext(sandbox);
vm.runInContext(dataCode, sandbox);
let articles = Array.from(sandbox.__articles || []);
const base = 'https://thedaydiary.com';
const supabaseFile = fs.readFileSync(path.join(__dirname, 'js/supabase.js'), 'utf8');
const urlMatch = supabaseFile.match(/const SUPABASE_URL\s*=\s*"([^"]+)"/);
const keyMatch = supabaseFile.match(/const SUPABASE_PUBLISHABLE_KEY\s*=\s*"([^"]+)"/);
async function getDbArticles(){
  if(!urlMatch || !keyMatch) return [];
  try {
    const endpoint = urlMatch[1] + '/rest/v1/articles?select=*&status=eq.published&order=created_at.desc';
    const res = await fetch(endpoint, {headers:{apikey:keyMatch[1], Authorization:'Bearer '+keyMatch[1]}});
    if(!res.ok) { console.warn('Supabase article fetch skipped:', res.status); return []; }
    return (await res.json()).map(row => ({
      id: row.slug, title: row.title, seo_title: row.seo_title || '', seo_description: row.seo_description || row.excerpt || '',
      ex: row.excerpt || '', cat: row.category || 'sketching', tags: row.tags || [],
      img: row.featured_image || 0, author: row.author || 'The Day Diary Editorial',
      date: row.published_at || row.created_at || '', min: Number(row.read_time)||5, body: row.content || [], status: 'published'
    })).filter(a=>a.id && a.title);
  } catch(e){ console.warn('Supabase unavailable during build; prerendering local articles only.'); return []; }
}
const escapeHtml = v => String(v ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function imagePath(i){ return sandbox.__u(i,1400).replace(/^\/|^themulbeleaf\//,'').replace(/^thedaydiary\//,'/thedaydiary/'); }
function renderBlocks(blocks, title){
 return (blocks||[]).map(b=>{
  if(!Array.isArray(b)) return '';
  const [t,v,extra]=b;
  if(t==='h') return `<h2>${v}</h2>`;
  if(t==='p') return `<p>${v}</p>`;
  if(t==='q') return `<blockquote>${v}</blockquote>`;
  if(t==='hr') return '<hr>';
  if(t==='a') return `<p><a href="${v}" rel="noopener noreferrer">${extra||v}</a></p>`;
  if(t==='ul' && Array.isArray(v)) return `<ul>${v.map(x=>`<li>${x}</li>`).join('')}</ul>`;
  if(t==='img') return `<figure><img src="${imagePath(v)}" alt="${escapeHtml(extra||title)}" loading="lazy"><figcaption>${extra||''}</figcaption></figure>`;
  if(t==='table' && Array.isArray(v) && v.length){return `<div class="table-wrap"><table><thead><tr>${v[0].map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${v.slice(1).map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;}
  return '';
 }).join('\n');
}
function dateIso(value){const d=new Date(value); return Number.isNaN(d.getTime())?'':d.toISOString().slice(0,10)}
function render(a){
 const slug=String(a.id).replace(/[^a-z0-9-]/gi,''); const title=a.title||'The Day Diary article';
 const seo=a.seo_title||title; const desc=a.seo_description||a.ex||`Read ${title} on The Day Diary.`;
 const url=`${base}/articles/${slug}.html`; const image=`${base}${imagePath(a.img).startsWith('/')?imagePath(a.img):'/'+imagePath(a.img)}`;
 const content=renderBlocks(a.body,title); const date=dateIso(a.date);
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(seo)} | The Day Diary</title><meta name="description" content="${escapeHtml(desc)}"><meta name="robots" content="index,follow"><link rel="canonical" href="${url}">
<meta property="og:type" content="article"><meta property="og:site_name" content="The Day Diary"><meta property="og:url" content="${url}"><meta property="og:title" content="${escapeHtml(seo)} | The Day Diary"><meta property="og:description" content="${escapeHtml(desc)}"><meta property="og:image" content="${image}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escapeHtml(seo)} | The Day Diary"><meta name="twitter:description" content="${escapeHtml(desc)}"><meta name="twitter:image" content="${image}">
<link rel="stylesheet" href="../css/style.css"><link rel="icon" href="/thedaydiary/favicon.png"><script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Article',headline:seo,description:desc,image:[image],author:{'@type':'Organization',name:a.author||'The Day Diary Editorial'},publisher:{'@type':'Organization',name:'The Day Diary',url:base},mainEntityOfPage:url,...(date?{datePublished:date,dateModified:date}:{})})}</script></head><body>
<div id="site-header"></div><main><div class="main-logo-head"><img src="/thedaydiary/logo.jpg" alt="The Day Diary"></div><div class="article-layout-shell section-shell"><article class="post"><header class="post-head"><div class="post-head-top"><a class="post-cat" href="../${escapeHtml(a.cat||'articles')}.html">${escapeHtml(String(a.cat||'articles').toUpperCase())}</a></div><h1>${title}</h1><div class="post-meta"><span class="post-meta-text"><strong>${escapeHtml(a.author||'The Day Diary Editorial')}</strong><span>${escapeHtml(a.date||'')} · ${a.min||5} min read</span></span></div></header><div class="post-hero"><img src="${image}" alt="${escapeHtml(title)}" fetchpriority="high"></div><div class="post-body">${content}</div><div class="post-foot"><a class="text-link" href="../articles.html">← All articles</a></div></article></div></main><div id="site-footer"></div><script src="../js/layout.js"></script></body></html>`;
}
(async()=>{
 const db=await getDbArticles(); const slugs=new Set(db.map(a=>a.id)); articles=[...db,...articles.filter(a=>!slugs.has(a.id))];
 const out=path.join(__dirname,'articles'); fs.mkdirSync(out,{recursive:true});
 for(const a of articles){if(a.status==='draft'||!a.id)continue; fs.writeFileSync(path.join(out,String(a.id).replace(/[^a-z0-9-]/gi,'')+'.html'),render(a));}
 // Update sitemap with generated static URLs while preserving existing static pages.
 const smPath=path.join(__dirname,'sitemap.xml');
 let sm=fs.existsSync(smPath)?fs.readFileSync(smPath,'utf8'):`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>`;
 const existing=new Set(Array.from(sm.matchAll(/<loc>(.*?)<\/loc>/g),m=>m[1]));
 for(const a of articles){if(!a.id||a.status==='draft')continue;const u=`${base}/articles/${String(a.id).replace(/[^a-z0-9-]/gi,'')}.html`;if(existing.has(u))continue;sm=sm.replace('</urlset>',`<url><loc>${u}</loc></url></urlset>`);}
 fs.writeFileSync(smPath,sm);
 console.log(`Pre-rendered ${articles.length} article page(s) into /articles/ and refreshed sitemap.`);
})();
