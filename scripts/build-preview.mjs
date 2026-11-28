import {readFileSync,mkdirSync,writeFileSync} from "node:fs";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
let html=read("preview/index.html").replace('<link rel="stylesheet" href="../src/routilet.css"><link rel="stylesheet" href="preview.css">',()=>"<style>\n"+read("src/routilet.css")+"\n"+read("preview/preview.css")+"\n</style>").replace('<script src="preview.js"></script>',()=>"<script>\n"+read("preview/preview.js")+"\n</script>");
html=html.replace(/src="\.\.\/src\/brand\/([a-z-]+\.svg)"/g,(_,name)=>'src="data:image/svg+xml;base64,'+Buffer.from(read("src/brand/"+name)).toString("base64")+'"');
mkdirSync(new URL("../dist/",import.meta.url),{recursive:true});
writeFileSync(new URL("../dist/preview.html",import.meta.url),html);
console.log("Built dist/preview.html");
