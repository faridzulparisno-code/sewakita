const $=id=>document.getElementById(id);let items=[],editId=null,curImg="";
const F=["name","category","price","description","location","provider_name","provider_wa"];
const show=(el,t)=>{el.textContent=t;el.hidden=!t};
async function load(){const{data,error}=await sb.from("items").select("*").order("id");if(error)return alert("Gagal memuat: "+error.message);items=data;
  $("tb").innerHTML=items.length?items.map(i=>`<tr><td><img src="${esc(i.image_url)}" alt=""></td><td>${esc(i.name)}</td><td>${esc(i.category)}</td><td>${rp(i.price)}</td>
  <td><button class="btn sec" data-t="${i.id}" style="padding:4px 10px"><span class="tag ${i.available?"ok":"no"}">${i.available?"Tersedia":"Disewa"}</span></button></td>
  <td><div class="act"><button class="btn sec" data-e="${i.id}">Edit</button><button class="btn dan" data-d="${i.id}">Hapus</button></div></td></tr>`).join(""):'<tr><td colspan="6" class="empty">Belum ada barang. Klik "Tambah barang".</td></tr>'}
async function enter(){ // hanya admin terdaftar yang boleh masuk dashboard
  const{data:{user}}=await sb.auth.getUser();if(!user)return;
  const{data}=await sb.from("admins").select("user_id").eq("user_id",user.id).maybeSingle();
  if(!data){await sb.auth.signOut();show($("lm"),"Akun ini bukan admin. Hubungi pemilik situs.");return}
  $("lf").hidden=true;$("dash").hidden=false;$("out").hidden=false;load()}
function openForm(i){editId=i?i.id:null;curImg=i?i.image_url:"";$("dt").textContent=i?"Edit barang":"Tambah barang";
  F.forEach(k=>$("f_"+k).value=i?i[k]??"":"");$("f_available").value=i&&!i.available?"0":"1";$("f_file").value="";
  $("pv").hidden=!curImg;$("pv").src=curImg;show($("fm"),"");$("dlg").showModal()}
if(!LIVE){$("warn").hidden=false;$("lf").querySelector("button").disabled=true}else{
 sb.auth.getSession().then(enter);
 $("lf").onsubmit=async e=>{e.preventDefault();show($("lm"),"");
  const{error}=await sb.auth.signInWithPassword({email:$("em").value,password:$("pw").value});
  if(error)return show($("lm"),"Email atau kata sandi salah.");enter()};
 $("out").onclick=async e=>{e.preventDefault();await sb.auth.signOut();location.reload()};
 $("add").onclick=()=>openForm(null);$("cx").onclick=()=>$("dlg").close();
 $("f_file").onchange=e=>{const f=e.target.files[0];if(f){$("pv").src=URL.createObjectURL(f);$("pv").hidden=false}};
 $("tb").onclick=async e=>{const b=e.target.closest("button");if(!b)return;const g=k=>items.find(x=>x.id==b.dataset[k]);
  if(b.dataset.e)openForm(g("e"));
  if(b.dataset.d&&confirm("Hapus barang ini?")){const{error}=await sb.from("items").delete().eq("id",b.dataset.d);if(error)alert(error.message);load()}
  if(b.dataset.t){const i=g("t");const{error}=await sb.from("items").update({available:!i.available}).eq("id",i.id);if(error)alert(error.message);load()}};
 $("ff").onsubmit=async e=>{e.preventDefault();$("sv").disabled=true;show($("fm"),"");
  try{let url=curImg;const f=$("f_file").files[0];
   if(f){if(f.size>3e6)throw new Error("Ukuran foto maksimal 3 MB.");const p=Date.now()+"-"+f.name.replace(/[^\w.-]/g,"_");
    const{error}=await sb.storage.from(CFG.BUCKET).upload(p,f);if(error)throw error;url=sb.storage.from(CFG.BUCKET).getPublicUrl(p).data.publicUrl}
   const row={available:$("f_available").value==="1",image_url:url||"https://loremflickr.com/640/440/rental?lock=1"};
   F.forEach(k=>row[k]=k==="price"?parseInt($("f_"+k).value,10):$("f_"+k).value.trim());
   const{error}=editId?await sb.from("items").update(row).eq("id",editId):await sb.from("items").insert(row);
   if(error)throw error;$("dlg").close();load()}catch(err){show($("fm"),"Gagal menyimpan: "+err.message)}
  $("sv").disabled=false}}
