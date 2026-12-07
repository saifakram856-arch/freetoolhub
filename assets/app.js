const categories=[
 {name:"Image Tools",icon:"▧",desc:"Edit and optimise images"},
 {name:"PDF Tools",icon:"▤",desc:"Work smarter with PDFs"},
 {name:"Text Tools",icon:"T",desc:"Write, count and transform"},
 {name:"Developer Tools",icon:"⌘",desc:"Format and encode data"},
 {name:"Calculators",icon:"＋",desc:"Fast everyday calculations"},
 {name:"SEO & Web Tools",icon:"⌕",desc:"Improve your web workflow"}
];
const tools=[
["image-compressor","Image Compressor","Image Tools","Reduce image file size in your browser.","▧"],
["image-resizer","Image Resizer","Image Tools","Resize images to custom dimensions.","↔"],
["image-to-base64","Image to Base64","Image Tools","Convert an image into a Base64 data URL.","▣"],
["color-picker","Color Picker","Image Tools","Pick a colour and copy HEX, RGB and HSL values.","◉"],
["jpg-to-png","JPG to PNG Converter","Image Tools","Convert JPG or other browser-supported images to PNG.","▧"],
["pdf-merger","PDF Merger","PDF Tools","Combine multiple PDF files into one document.","▤"],
["pdf-page-counter","PDF Page Counter","PDF Tools","Count pages in a PDF document.","▤"],
["word-counter","Word Counter","Text Tools","Count words, characters, sentences and reading time.","T"],
["case-converter","Case Converter","Text Tools","Convert text to upper, lower, title or sentence case.","Aa"],
["remove-line-breaks","Remove Line Breaks","Text Tools","Clean unwanted line breaks from copied text.","↵"],
["text-reverser","Text Reverser","Text Tools","Reverse text or reverse the order of words.","⇄"],
["character-frequency","Character Frequency","Text Tools","See how often each character appears.","≋"],
["json-formatter","JSON Formatter","Developer Tools","Format and validate JSON data.","{}"],
["json-minifier","JSON Minifier","Developer Tools","Minify valid JSON into a compact string.","{}"],
["base64-encoder","Base64 Encoder / Decoder","Developer Tools","Encode text to Base64 or decode Base64 text.","64"],
["url-encoder","URL Encoder / Decoder","Developer Tools","Encode or decode URL components.","↗"],
["html-escape","HTML Entity Encoder","Developer Tools","Escape or unescape HTML special characters.","</>"],
["uuid-generator","UUID Generator","Developer Tools","Generate random UUID v4 identifiers.","✳"],
["password-generator","Password Generator","Developer Tools","Create a random password with custom options.","⚿"],
["timestamp-converter","Unix Timestamp Converter","Developer Tools","Convert Unix timestamps to readable dates.","◷"],
["percentage-calculator","Percentage Calculator","Calculators","Calculate a percentage of any number.","%"],
["age-calculator","Age Calculator","Calculators","Calculate age from a date of birth.","◷"],
["bmi-calculator","BMI Calculator","Calculators","Calculate body mass index from height and weight.","＋"],
["emi-calculator","EMI Calculator","Calculators","Estimate monthly loan payments.","₹"],
["gst-calculator","GST Calculator","Calculators","Add or remove GST from an amount.","₹"],
["word-to-slug","URL Slug Generator","SEO & Web Tools","Turn titles into clean URL slugs.","⌁"],
["meta-tag-generator","Meta Tag Generator","SEO & Web Tools","Generate basic SEO title and description tags.","⌕"],
["robots-generator","Robots.txt Generator","SEO & Web Tools","Create a basic robots.txt file.","⌗"],
["qr-code-generator","QR Code Generator","SEO & Web Tools","Create a QR code for text or a URL.","▦"],
["lorem-ipsum","Lorem Ipsum Generator","Text Tools","Generate placeholder text for layouts.","¶"]
].map((x,i)=>({id:x[0],name:x[1],category:x[2],desc:x[3],icon:x[4],popular:i<8}));
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let activeCategory="All", query="";
function renderCategories(){ $("#categoryGrid").innerHTML=categories.map(c=>`<button class="category-card" data-category="${c.name}"><span class="category-icon">${c.icon}</span><b>${c.name}</b><small>${c.desc}</small></button>`).join("");}
function renderFilters(){ $("#filterPills").innerHTML=['All',...categories.map(c=>c.name)].map(c=>`<button class="filter-pill ${activeCategory===c?'active':''}" data-category="${c}">${c==='All'?'All tools':c}</button>`).join("");}
function renderTools(){let list=tools.filter(t=>(activeCategory==="All"||t.category===activeCategory)&&(`${t.name} ${t.desc} ${t.category}`).toLowerCase().includes(query));if($("#sortTools").value==="az")list.sort((a,b)=>a.name.localeCompare(b.name));else list.sort((a,b)=>Number(b.popular)-Number(a.popular));$("#toolGrid").innerHTML=list.map(t=>`<button class="tool-card" data-tool="${t.id}"><div class="tool-card-top"><span class="tool-icon">${t.icon}</span>${t.popular?'<span class="tool-tag">POPULAR</span>':''}</div><h3>${t.name}</h3><p>${t.desc}</p><span class="tool-arrow">↗</span></button>`).join("");$("#resultCount").textContent=`${list.length} tool${list.length===1?'':'s'}`;$("#emptyState").classList.toggle("hidden",list.length!==0);}
function refresh(){renderFilters();renderTools()}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function field(label,html){return `<label>${label}${html}</label>`}
function input(id,placeholder="",type="text",value=""){return `<input id="${id}" type="${type}" placeholder="${placeholder}" value="${value}">`}
function area(id,placeholder="Enter text here..."){return `<textarea id="${id}" placeholder="${placeholder}"></textarea>`}
function actions(buttons='<button class="primary-button" id="runTool">Run tool</button>'){return `<div class="tool-actions">${buttons}</div>`}
function output(){return '<div class="tool-output" id="output"></div>'}
function setOutput(v){const o=$("#output");if(o)o.textContent=v}
function downloadBlob(blob,name){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function copyText(s){navigator.clipboard?.writeText(s).then(()=>toast("Copied to clipboard")).catch(()=>toast("Copy unavailable in this browser"))}
function openTool(id){const t=tools.find(x=>x.id===id);if(!t)return;$("#modalCategory").textContent=t.category.toUpperCase();$("#modalTitle").textContent=t.name;$("#modalDescription").textContent=t.desc;$("#toolInterface").innerHTML=toolMarkup(id);$("#toolModal").classList.remove("hidden");document.body.style.overflow="hidden";bindTool(id)}
function closeTool(){$("#toolModal").classList.add("hidden");document.body.style.overflow=""}
function toolMarkup(id){
 const textTools=["case-converter","remove-line-breaks","text-reverser","character-frequency","word-counter"];
 if(id==="image-compressor"||id==="image-resizer"||id==="jpg-to-png")return `${field("Choose an image",input("file","","file"))}${id==="image-compressor"?field("Image quality (0.1–1)",input("quality","","number","0.75")):id==="image-resizer"?`<div class="two-fields">${field("Width (px)",input("width","e.g. 1200","number"))}${field("Height (px)",input("height","e.g. 800","number"))}</div>`:""}${actions()}${output()}<p class="tool-note">Image processing runs locally in your browser. Output format: ${id==="jpg-to-png"?"PNG":"JPEG"}.</p>`;
 if(id==="image-to-base64")return `${field("Choose an image",input("file","","file"))}${actions()}${output()}<button class="secondary-button" id="copyOutput">Copy Base64</button>`;
 if(id==="color-picker")return `${field("Choose a colour",input("color","","color","#8b5cf6"))}${field("HEX",input("hex","","text","#8b5cf6"))}${field("RGB",input("rgb","","text"))}${field("HSL",input("hsl","","text"))}<div class="tool-actions"><button class="primary-button" id="copyHex">Copy HEX</button></div>`;
 if(id==="pdf-merger")return `${field("Choose 2 or more PDF files",'<input id="file" type="file" accept="application/pdf" multiple>')}${actions('<button class="primary-button" id="runTool">Merge PDFs</button>')}${output()}<p class="tool-note">Uses pdf-lib in your browser. Keep the tab open while merging.</p>`;
 if(id==="pdf-page-counter")return `${field("Choose a PDF",input("file","","file"))}${actions('<button class="primary-button" id="runTool">Count pages</button>')}${output()}`;
 if(textTools.includes(id))return `${field("Your text",area("text"))}${id==="case-converter"?`<div class="tool-actions"><button class="secondary-button" data-case="upper">UPPERCASE</button><button class="secondary-button" data-case="lower">lowercase</button><button class="secondary-button" data-case="title">Title Case</button><button class="secondary-button" data-case="sentence">Sentence case</button></div>`:actions()}${output()}${id==="word-counter"?"":'<button class="secondary-button" id="copyOutput">Copy result</button>'}`;
 if(id==="json-formatter"||id==="json-minifier")return `${field("JSON input",area("text",'Paste JSON here...'))}${actions()}${output()}<button class="secondary-button" id="copyOutput">Copy result</button>`;
 if(["base64-encoder","url-encoder","html-escape"].includes(id))return `${field("Input",area("text"))}${actions('<button class="primary-button" id="encode">Encode</button><button class="secondary-button" id="decode">Decode</button>')}${output()}<button class="secondary-button" id="copyOutput">Copy result</button>`;
 if(id==="uuid-generator")return `${field("How many UUIDs?",input("count","","number","5"))}${actions('<button class="primary-button" id="runTool">Generate UUIDs</button>')}${output()}<button class="secondary-button" id="copyOutput">Copy result</button>`;
 if(id==="password-generator")return `${field("Password length (8–128)",input("length","","number","20"))}${field("Include symbols",'<input id="symbols" type="checkbox" checked>')}${actions('<button class="primary-button" id="runTool">Generate password</button>')}${output()}<button class="secondary-button" id="copyOutput">Copy password</button>`;
 if(id==="timestamp-converter")return `${field("Unix timestamp (seconds or milliseconds)",input("stamp","e.g. 1735689600"))}${actions()}${output()}`;
 if(id==="percentage-calculator")return `${field("Percentage (%)",input("percent","e.g. 15","number"))}${field("Number",input("number","e.g. 250","number"))}${actions()}${output()}`;
 if(id==="age-calculator")return `${field("Date of birth",input("dob","","date"))}${actions()}${output()}`;
 if(id==="bmi-calculator")return `${field("Weight (kg)",input("weight","e.g. 65","number"))}${field("Height (cm)",input("height","e.g. 170","number"))}${actions()}${output()}<p class="tool-note">BMI is a screening measure, not a medical diagnosis.</p>`;
 if(id==="emi-calculator")return `${field("Loan amount",input("amount","e.g. 500000","number"))}${field("Annual interest rate (%)",input("rate","e.g. 9","number"))}${field("Tenure (years)",input("years","e.g. 5","number"))}${actions()}${output()}`;
 if(id==="gst-calculator")return `${field("Amount",input("amount","e.g. 1000","number"))}${field("GST rate",'<select id="rate"><option>5</option><option>12</option><option selected>18</option><option>28</option></select>')}${field("Calculation",'<select id="mode"><option value="add">Add GST</option><option value="remove">Remove GST (inclusive amount)</option></select>')}${actions()}${output()}`;
 if(id==="word-to-slug")return `${field("Page title",input("text","Enter a page title"))}${actions()}${output()}<button class="secondary-button" id="copyOutput">Copy slug</button>`;
 if(id==="meta-tag-generator")return `${field("Page title",input("title","Page title"))}${field("Description",area("description","Write a concise page description..."))}${field("Page URL",input("url","https://example.com/page"))}${actions()}${output()}<button class="secondary-button" id="copyOutput">Copy tags</button>`;
 if(id==="robots-generator")return `${field("Sitemap URL",input("sitemap","https://example.com/sitemap.xml"))}${field("Disallow path (optional)",input("disallow","/admin/"))}${actions()}${output()}<button class="secondary-button" id="downloadOutput">Download robots.txt</button>`;
 if(id==="qr-code-generator")return `${field("Text or URL",input("qrtext","https://example.com"))}${field("Size (px)",input("size","","number","256"))}${actions('<button class="primary-button" id="runTool">Generate QR code</button>')}${output()}<div id="qrResult"></div><p class="tool-note">QR generation uses a third-party QR image endpoint; do not encode confidential information.</p>`;
 if(id==="lorem-ipsum")return `${field("Paragraphs",input("count","","number","3"))}${actions()}${output()}<button class="secondary-button" id="copyOutput">Copy text</button>`;
 return "<p>Tool unavailable.</p>";
}
function bindTool(id){
 const run=$("#runTool"), out=()=>$("#output"), val=x=>$("#"+x)?.value??"";
 const click=(sel,fn)=>$(sel)?.addEventListener("click",fn);
 if(id==="image-compressor"||id==="image-resizer"||id==="jpg-to-png"||id==="image-to-base64"||id==="pdf-merger"||id==="pdf-page-counter"){
  run?.addEventListener("click",async()=>{const f=$("#file")?.files?.[0];if(!f){toast("Choose a file first");return}
   try{
    if(id==="pdf-merger"||id==="pdf-page-counter"){if(!window.PDFLib)throw Error("PDF library is still loading. Try again in a moment.");if(id==="pdf-page-counter"){const doc=await PDFLib.PDFDocument.load(await f.arrayBuffer());setOutput(`This PDF contains ${doc.getPageCount()} page(s).`)}else{const files=[...$("#file").files];if(files.length<2){toast("Choose at least two PDFs");return}const merged=await PDFLib.PDFDocument.create();for(const file of files){const doc=await PDFLib.PDFDocument.load(await file.arrayBuffer());const pages=await merged.copyPages(doc,doc.getPageIndices());pages.forEach(p=>merged.addPage(p))}downloadBlob(new Blob([await merged.save()],{type:"application/pdf"}),"merged.pdf");setOutput(`Merged ${files.length} PDF files successfully.`)}return}
    if(id==="image-to-base64"){const data=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(f)});setOutput(data);return}
    const img=new Image(), url=URL.createObjectURL(f);img.onload=()=>{let w=img.width,h=img.height;if(id==="image-resizer"){w=Number(val("width"))||w;h=Number(val("height"))||h}else if(id==="image-compressor"){const max=1800;if(w>max||h>max){const scale=Math.min(max/w,max/h);w=Math.round(w*scale);h=Math.round(h*scale)}}const c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(img,0,0,w,h);c.toBlob(blob=>{downloadBlob(blob,id==="jpg-to-png"?"converted.png":"optimised.jpg");setOutput(`Done. Original: ${img.width} × ${img.height}px. Output: ${w} × ${h}px. File size: ${(blob.size/1024).toFixed(1)} KB.`);URL.revokeObjectURL(url)},id==="jpg-to-png"?"image/png":"image/jpeg",Math.max(.1,Math.min(1,Number(val("quality"))||.75)))};img.onerror=()=>{URL.revokeObjectURL(url);toast("Could not read this image")};img.src=url;
   }catch(e){setOutput("Error: "+e.message)}
  });
 }
 if(id==="color-picker"){const update=()=>{const c=val("color");$("#hex").value=c;const n=parseInt(c.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255;$("#rgb").value=`rgb(${r}, ${g}, ${b})`;let rr=r/255,gg=g/255,bb=b/255,max=Math.max(rr,gg,bb),min=Math.min(rr,gg,bb),h,s,l=(max+min)/2;if(max===min)h=s=0;else{let d=max-min;s=l>.5?d/(2-max-min):d/(max+min);switch(max){case rr:h=(gg-bb)/d+(gg<bb?6:0);break;case gg:h=(bb-rr)/d+2;break;default:h=(rr-gg)/d+4}h/=6}$("#hsl").value=`hsl(${Math.round(h*360)}, ${Math.round(s*100)}%, ${Math.round(l*100)}%)`};$("#color").addEventListener("input",update);click("#copyHex",()=>copyText(val("hex")));update()}
 if(["case-converter","remove-line-breaks","text-reverser","character-frequency","word-counter"].includes(id)){if(id==="case-converter")$$("[data-case]").forEach(b=>b.onclick=()=>{let s=val("text");const mode=b.dataset.case;if(mode==="upper")s=s.toUpperCase();if(mode==="lower")s=s.toLowerCase();if(mode==="title")s=s.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());if(mode==="sentence")s=s.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g,c=>c.toUpperCase());setOutput(s)});else run?.addEventListener("click",()=>{let s=val("text");if(id==="remove-line-breaks")s=s.replace(/\s*[\r\n]+\s*/g," ").trim();if(id==="text-reverser")s=[...s].reverse().join("");if(id==="character-frequency"){const m={};for(const c of s)m[c]=(m[c]||0)+1;s=Object.entries(m).map(([c,n])=>`${c===" "?"[space]":c==="\\n"?"[newline]":c}: ${n}`).join("\n")}if(id==="word-counter"){const words=s.trim()?s.trim().split(/\s+/).length:0;const chars=s.length;const sentences=(s.match(/[.!?]+/g)||[]).length;setOutput(`Words: ${words}\nCharacters (with spaces): ${chars}\nCharacters (without spaces): ${s.replace(/\s/g,"").length}\nSentences (approx.): ${sentences}\nReading time: ${Math.max(1,Math.ceil(words/200))} min`);return}setOutput(s)});}
 if(id==="json-formatter"||id==="json-minifier")run?.addEventListener("click",()=>{try{const obj=JSON.parse(val("text"));setOutput(id==="json-formatter"?JSON.stringify(obj,null,2):JSON.stringify(obj))}catch(e){setOutput("Invalid JSON: "+e.message)}});
 if(["base64-encoder","url-encoder","html-escape"].includes(id)){const fn=mode=>{try{let s=val("text"),r;if(id==="base64-encoder")r=mode==="encode"?btoa(unescape(encodeURIComponent(s))):decodeURIComponent(escape(atob(s)));if(id==="url-encoder")r=mode==="encode"?encodeURIComponent(s):decodeURIComponent(s);if(id==="html-escape"){if(mode==="encode")r=s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");else{const d=document.createElement("textarea");d.innerHTML=s;r=d.value}}setOutput(r)}catch(e){setOutput("Could not "+mode+": "+e.message)}};click("#encode",()=>fn("encode"));click("#decode",()=>fn("decode"))}
 if(id==="uuid-generator")run?.addEventListener("click",()=>{const n=Math.max(1,Math.min(100,Number(val("count"))||1));setOutput(Array.from({length:n},()=>crypto.randomUUID?crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==="x"?r:(r&3|8)).toString(16)})).join("\n"))});
 if(id==="password-generator")run?.addEventListener("click",()=>{const n=Math.max(8,Math.min(128,Number(val("length"))||20)),chars="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789"+($("#symbols").checked?"!@#$%^&*()-_=+[]{}?":"");let s="";const bytes=crypto.getRandomValues(new Uint8Array(n));for(let i=0;i<n;i++)s+=chars[bytes[i]%chars.length];setOutput(s)});
 if(id==="timestamp-converter")run?.addEventListener("click",()=>{let n=Number(val("stamp"));if(!Number.isFinite(n)){setOutput("Enter a valid timestamp.");return}if(Math.abs(n)<1e12)n*=1000;const d=new Date(n);setOutput(Number.isNaN(d.getTime())?"Timestamp is out of range.":`${d.toString()}\nISO: ${d.toISOString()}`)});
 if(id==="percentage-calculator")run?.addEventListener("click",()=>setOutput(`${val("percent")}% of ${val("number")} = ${(Number(val("percent"))*Number(val("number"))/100).toLocaleString()}`));
 if(id==="age-calculator")run?.addEventListener("click",()=>{const d=new Date(val("dob")),now=new Date();if(!val("dob")||d>now){setOutput("Enter a valid past date.");return}let y=now.getFullYear()-d.getFullYear(),m=now.getMonth()-d.getMonth(),day=now.getDate()-d.getDate();if(day<0){m--;day+=new Date(now.getFullYear(),now.getMonth(),0).getDate()}if(m<0){y--;m+=12}setOutput(`${y} years, ${m} months and ${day} days` )});
 if(id==="bmi-calculator")run?.addEventListener("click",()=>{const w=Number(val("weight")),h=Number(val("height"))/100;if(w<=0||h<=0){setOutput("Enter valid height and weight.");return}setOutput(`BMI: ${(w/(h*h)).toFixed(1)}\nThis is a general screening value, not a diagnosis.`)});
 if(id==="emi-calculator")run?.addEventListener("click",()=>{const p=Number(val("amount")),r=Number(val("rate"))/1200,n=Number(val("years"))*12;if(p<=0||n<=0||r<0){setOutput("Enter valid loan details.");return}const emi=r===0?p/n:p*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);setOutput(`Monthly EMI: ${emi.toFixed(2)}\nTotal payment: ${(emi*n).toFixed(2)}\nTotal interest: ${(emi*n-p).toFixed(2)}\nIllustrative estimate only; lender terms may differ.`)});
 if(id==="gst-calculator")run?.addEventListener("click",()=>{const a=Number(val("amount")),r=Number(val("rate"))/100;if(a<0){setOutput("Enter a valid amount.");return}if(val("mode")==="add")setOutput(`Base amount: ${a.toFixed(2)}\nGST: ${(a*r).toFixed(2)}\nTotal: ${(a*(1+r)).toFixed(2)}`);else setOutput(`Base amount: ${(a/(1+r)).toFixed(2)}\nGST included: ${(a-a/(1+r)).toFixed(2)}\nInclusive total: ${a.toFixed(2)}`)});
 if(id==="word-to-slug")run?.addEventListener("click",()=>setOutput(val("text").toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g,"").trim().replace(/[\s_-]+/g,"-").replace(/^-+|-+$/g,"")));
 if(id==="meta-tag-generator")run?.addEventListener("click",()=>{const s=`<title>${val("title").replace(/</g,"&lt;")}</title>\n<meta name="description" content="${val("description").replace(/"/g,"&quot;")}">\n<link rel="canonical" href="${val("url")}">`;setOutput(s)});
 if(id==="robots-generator")run?.addEventListener("click",()=>{const s=`User-agent: *\nAllow: /\n${val("disallow")?`Disallow: ${val("disallow")}\n`:""}${val("sitemap")?`Sitemap: ${val("sitemap")}`:""}`;setOutput(s)});
 if(id==="qr-code-generator")run?.addEventListener("click",()=>{const s=val("qrtext"),size=Math.max(100,Math.min(1000,Number(val("size"))||256));if(!s){toast("Enter text or URL");return}$("#qrResult").innerHTML=`<img alt="Generated QR code" width="${size}" height="${size}" style="max-width:100%;background:white;padding:10px;border-radius:10px" src="https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(s)}"><p class="tool-note">Generated using an external QR service.</p>`});
 if(id==="lorem-ipsum")run?.addEventListener("click",()=>{const p=Math.max(1,Math.min(20,Number(val("count"))||1)),base="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Donec sed odio dui. Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum.";setOutput(Array.from({length:p},()=>base).join("\n\n"))});
 click("#copyOutput",()=>copyText(out()?.textContent||""));click("#downloadOutput",()=>downloadBlob(new Blob([out()?.textContent||""],{type:"text/plain"}),"robots.txt"));
}
$("#categoryGrid").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(b){activeCategory=b.dataset.category;refresh();$("#tools").scrollIntoView({behavior:"smooth"})}});
$("#filterPills").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(b){activeCategory=b.dataset.category;refresh()}});
$("#toolGrid").addEventListener("click",e=>{const b=e.target.closest("[data-tool]");if(b)openTool(b.dataset.tool)});
$("#toolSearch").addEventListener("input",e=>{query=e.target.value.toLowerCase().trim();activeCategory="All";refresh();if(location.hash!=="#tools"&&query)history.replaceState(null,"","#tools")});
$$("[data-search]").forEach(b=>b.addEventListener("click",()=>{$("#toolSearch").value=b.dataset.search;query=b.dataset.search;activeCategory="All";refresh();$("#tools").scrollIntoView({behavior:"smooth"})}));
$("#sortTools").addEventListener("change",renderTools);$("#clearSearch").onclick=()=>{$("#toolSearch").value="";query="";activeCategory="All";refresh()};
$("#closeModal").onclick=closeTool;$("#toolModal").addEventListener("click",e=>{if(e.target.id==="toolModal")closeTool()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeTool()});
$("#themeToggle").onclick=()=>{document.body.classList.toggle("light");$("#themeToggle").textContent=document.body.classList.contains("light")?"☾":"☼"};
$("#menuToggle").onclick=()=>$(".desktop-nav").classList.toggle("open");$$(".desktop-nav a").forEach(a=>a.addEventListener("click",()=>$(".desktop-nav").classList.remove("open")));
$("#newsletterForm").onsubmit=e=>{e.preventDefault();$("#newsletterMessage").textContent="Thanks! Connect a newsletter provider to receive subscriptions.";toast("Demo only — no email was sent.")};
$("#year").textContent=new Date().getFullYear();renderCategories();refresh();
