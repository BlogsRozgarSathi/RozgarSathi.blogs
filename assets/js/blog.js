const POSTS_JSON="data/posts.json";
const PER_PAGE=10;
let publishedPosts=[];
let currentPage=1;

function esc(value=""){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function validLocalUrl(url=""){
  return typeof url==="string" && url.startsWith("posts/") && !url.includes("..") && !url.includes("\\") && !url.includes("://");
}
function niceDate(value){
  if(!value)return "";
  const d=new Date(value+"T00:00:00");
  return Number.isNaN(d.getTime())?"":d.toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
}
async function initBlog(){
  const grid=document.getElementById("articleGrid");
  try{
    const response=await fetch(POSTS_JSON+"?v="+Date.now());
    if(!response.ok)throw new Error("Could not load data/posts.json");
    const rows=await response.json();
    if(!Array.isArray(rows))throw new Error("posts.json must contain an array");
    publishedPosts=rows.filter(p=>p && p.status==="published" && p.title && validLocalUrl(p.url))
      .sort((a,b)=>(b.date||"").localeCompare(a.date||""));
    renderPage();
  }catch(err){
    console.error(err);
    grid.innerHTML='<div class="notice"><strong>Articles could not be loaded.</strong><br>Check that data/posts.json exists and contains valid JSON.</div>';
  }
}
function renderPage(){
  const grid=document.getElementById("articleGrid");
  const count=document.getElementById("articleCount");
  const start=(currentPage-1)*PER_PAGE;
  const pageRows=publishedPosts.slice(start,start+PER_PAGE);
  if(count)count.textContent=publishedPosts.length+" published articles";
  if(!pageRows.length){
    grid.innerHTML='<div class="notice">No published articles yet. Published articles will appear here.</div>';
  }else{
    grid.innerHTML=pageRows.map(p=>`
      <article class="article-card">
        <a href="${esc(p.url)}"><img src="${esc(p.image||"assets/images/default/article-placeholder.svg")}" alt="${esc(p.title)}" loading="lazy" onerror="this.src='assets/images/default/article-placeholder.svg'"></a>
        <div class="article-card-body">
          <span class="article-category">${esc(p.category||"General")}</span>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.excerpt||"")}</p>
          <div class="article-card-foot"><span>${esc(niceDate(p.date))}</span><a class="read-more" href="${esc(p.url)}">READ MORE →</a></div>
        </div>
      </article>`).join("");
  }
  renderPagination();
}
function renderPagination(){
  const el=document.getElementById("pagination");
  const total=Math.ceil(publishedPosts.length/PER_PAGE);
  if(total<=1){el.innerHTML="";return;}
  let html=`<button ${currentPage===1?"disabled":""} data-page="${currentPage-1}">Previous</button>`;
  for(let n=1;n<=total;n++)html+=`<button class="${n===currentPage?"active":""}" data-page="${n}" ${n===currentPage?'aria-current="page"':""}>${n}</button>`;
  html+=`<button ${currentPage===total?"disabled":""} data-page="${currentPage+1}">Next</button>`;
  el.innerHTML=html;
  el.querySelectorAll("button[data-page]").forEach(btn=>btn.addEventListener("click",()=>{
    const n=Number(btn.dataset.page);if(n<1||n>total)return;currentPage=n;renderPage();
    document.getElementById("latest")?.scrollIntoView({behavior:"smooth"});
  }));
}
document.addEventListener("DOMContentLoaded",initBlog);
