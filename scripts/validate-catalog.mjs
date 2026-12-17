import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const catalog=JSON.parse(fs.readFileSync(path.join(root,'catalog.json'),'utf8'));
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.name==='.git'?[]:e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const files=walk(root);
let errors=[];let broken=[];
if(catalog.length!==46||new Set(catalog.map(x=>x.name)).size!==46)errors.push('Expected 46 distinct skills');
for(const c of catalog){
 const file=path.join(root,c.path,'SKILL.md');
 if(!fs.existsSync(file)){errors.push('Missing '+c.name);continue;}
 const text=fs.readFileSync(file,'utf8');
 const name=text.match(/^name:\s*([^\r\n]+)/m)?.[1]?.replace(/^['"]|['"]$/g,'');
 if(name!==c.name)errors.push(`Name mismatch ${c.name}: ${name}`);
 if(!/^description:\s*\S/m.test(text))errors.push('Missing description '+c.name);
 if(c.license==='MIT'&&!fs.existsSync(path.join(root,c.path,'LICENSE')))errors.push('Missing license '+c.name);
}
for(const file of files.filter(f=>f.endsWith('.md'))){
 const text=fs.readFileSync(file,'utf8').replace(/```[\s\S]*?```/g,'');
 for(const match of text.matchAll(/\]\(([^)]+)\)/g)){
  let link=match[1].split('#')[0];
  if(!link||/^(https?:|mailto:|data:)/i.test(link)||/[<>{}*]/.test(link))continue;
  if(!fs.existsSync(path.resolve(path.dirname(file),decodeURIComponent(link))))broken.push({file:path.relative(root,file),link});
 }
}
const skillFiles=files.filter(f=>path.basename(f)==='SKILL.md');
if(skillFiles.length!==46)errors.push('Unexpected SKILL.md count: '+skillFiles.length);
const restricted=files.filter(f=>/artifact_tool_docs|reference\.(pptx|xlsx)|render_docx\.py|\.local\.json|inventory\.local/i.test(f));
if(restricted.length)errors.push('Unexpected runtime or local artifacts');
console.log(JSON.stringify({skills:catalog.length,skillFiles:skillFiles.length,files:files.length,errors,brokenLinks:broken},null,2));
if(errors.length||broken.length)process.exitCode=1;
