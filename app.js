const $=id=>document.getElementById(id);
let items=[];const CATS=["Sound System","Tenda dan Kursi","Kamera","Perlengkapan Camping","Peralatan Elektronik"];
const card=i=>`<a class="card" href="#item/${i.id}"><img src="${esc(i.image_url)}" alt="${esc(i.name)}" loading="lazy"><div class="b"><span class="tag ${i.available?"ok":"no"}">${i.available?"Tersedia":"Sedang disewa"}</span><h3>${esc(i.name)}</h3><p>${esc(i.description).slice(0,85)}...</p><p>📍 ${esc(i.location)}</p><div class="price">${rp(i.price)} <small>/ hari</small></div></div></a>`;
function filtered(){const q=$("q").value.toLowerCase().trim(),c=$("cat").value,a=$("av").value;
  return items.filter(i=>(!c||i.category===c)&&(a===""||i.available===(a==="1"))&&(!q||(i.name+i.description+i.category).toLowerCase().includes(q)))}
function renderKatalog(){const l=filtered();$("count").textContent=l.length+" barang ditemukan";
  $("grid").innerHTML=l.length?l.map(card).join(""):'<p class="empty">Tidak ada barang yang cocok. Coba kata kunci atau kategori lain.</p>'}
function renderDetail(id){const i=items.find(x=>x.id==id);
  if(!i){$("detail").innerHTML='<p class="empty">Barang tidak ditemukan. <a href="#katalog"><u>Kembali ke katalog</u></a></p>';return}
  const msg=`Halo ${i.provider_name}, saya ingin menyewa:\n\nBarang: ${i.name}\nHarga: ${rp(i.price)} per hari\nLokasi: ${i.location}\n\nTanggal sewa: \nLama sewa: \nNama penyewa: \n\nDari website SewaKita.`;
  const wa=`https://wa.me/${i.provider_wa}?text=${encodeURIComponent(msg)}`;
  $("detail").innerHTML=`<p style="margin-bottom:14px"><a href="#katalog"><u>← Kembali ke katalog</u></a></p><div class="det"><img src="${esc(i.image_url)}" alt="${esc(i.name)}"><div>
  <span class="tag ${i.available?"ok":"no"}">${i.available?"Tersedia":"Sedang disewa"}</span><h2 style="margin-top:8px">${esc(i.name)}</h2><p class="sub">${esc(i.category)}</p>
  <div class="price" style="font-size:1.6rem">${rp(i.price)} <small>/ hari</small></div><p style="margin-top:10px">${esc(i.description)}</p>
  <div class="box"><b>Penyedia:</b> ${esc(i.provider_name)}<br><b>Lokasi:</b> ${esc(i.location)}<br><b>WhatsApp:</b> +${esc(i.provider_wa)}</div>
  ${i.available?`<a class="btn wa" href="${wa}" target="_blank" rel="noopener">Pesan via WhatsApp</a>`:`<button class="btn wa" disabled>Sedang disewa</button>`}
  <p class="note">Data simulasi untuk tugas kuliah.</p></div></div>`}
function route(){const h=(location.hash||"#beranda").slice(1),[p,arg]=h.split("/");
  const page=["beranda","katalog","cara-sewa","tentang","item"].includes(p)?p:"beranda";
  ["beranda","katalog","detail","cara-sewa","tentang"].forEach(x=>$("v-"+x).hidden=x!==(page==="item"?"detail":page));
  document.querySelectorAll(".menu a").forEach(a=>a.classList.toggle("on",a.dataset.p===(page==="item"?"katalog":page)));
  $("menu").classList.remove("open");window.scrollTo(0,0);
  if(page==="katalog")renderKatalog();if(page==="item")renderDetail(arg)}
function goCat(c,q){$("cat").value=c||"";$("q").value=q||"";$("av").value="";location.hash="#katalog";if(location.hash==="#katalog")renderKatalog()}
async function init(){
  items=await getItems();
  $("cat").innerHTML='<option value="">Semua kategori</option>'+CATS.map(c=>`<option>${c}</option>`).join("");
  $("cats").innerHTML=CATS.map(c=>`<button class="cat" data-c="${c}">${c}<small>${items.filter(i=>i.category===c).length} barang</small></button>`).join("");
  $("cats").onclick=e=>{const b=e.target.closest(".cat");if(b)goCat(b.dataset.c)};
  $("home-grid").innerHTML=items.slice(0,6).map(card).join("");
  $("hs").onsubmit=e=>{e.preventDefault();goCat("",$("hq").value)};
  ["q","cat","av"].forEach(id=>$(id).addEventListener("input",renderKatalog));
  $("burger").onclick=()=>$("menu").classList.toggle("open");
  addEventListener("hashchange",route);route()}
init();
