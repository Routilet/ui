import {readFileSync,writeFileSync,mkdirSync,cpSync,rmSync,readdirSync} from "node:fs";
import {createHash} from "node:crypto";
import {join} from "node:path";
import {fileURLToPath} from "node:url";
const root=fileURLToPath(new URL("../",import.meta.url)),out=join(root,"dist","snapshot");
const {version}=JSON.parse(readFileSync(join(root,"package.json"),"utf8"));
rmSync(out,{recursive:true,force:true});mkdirSync(out,{recursive:true});cpSync(join(root,"src"),out,{recursive:true});
const files={};function walk(dir,prefix=""){for(const name of readdirSync(dir).sort()){const rel=prefix+name,p=join(dir,name);if(readdirSync(dir,{withFileTypes:true}).find(x=>x.name===name).isDirectory())walk(p,rel+"/");else files[rel]=createHash("sha256").update(readFileSync(p)).digest("hex");}}walk(out);
writeFileSync(join(out,"manifest.json"),JSON.stringify({version,algorithm:"sha256",files},null,2)+"\n");console.log("Exported UI "+version+" ("+Object.keys(files).length+" files)");
