import {readFileSync,writeFileSync} from "node:fs";
const sprite=readFileSync(new URL("../src/icons/sprite.svg",import.meta.url),"utf8");
const file=new URL("../preview/index.html",import.meta.url);
const html=readFileSync(file,"utf8");
const symbols=sprite.match(/<svg[^>]*>([\s\S]*)<\/svg>/)[1].trim().replace(/<symbol id="([^"]+)"/g,(_,name)=>'<symbol id="routilet-icon-'+name+'"');
const next=html.replace(/<!-- ICONS:START -->[\s\S]*?<!-- ICONS:END -->/,()=>`<!-- ICONS:START -->\n<svg xmlns="http://www.w3.org/2000/svg" hidden aria-hidden="true"><defs>\n${symbols}\n</defs></svg>\n<!-- ICONS:END -->`);
if(!html.includes("<!-- ICONS:START -->"))throw Error("missing icon include");
if(process.argv.includes("--check")){if(html!==next)throw Error("stale icon preview; run npm run icons:sync");}else writeFileSync(file,next);
