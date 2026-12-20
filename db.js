// Lapisan data: Supabase jika dikonfigurasi, jika tidak memakai data demo (hanya baca).
const CFG=window.SEWAKITA;
const LIVE=!!(CFG.SUPABASE_URL&&CFG.SUPABASE_ANON_KEY&&window.supabase);
const sb=LIVE?window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY):null;
const rp=n=>"Rp "+Number(n).toLocaleString("id-ID");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function getItems(){
  if(!LIVE)return window.DEMO_ITEMS;
  const{data,error}=await sb.from("items").select("*").order("id");
  if(error){console.error(error);return window.DEMO_ITEMS}
  return data;
}
