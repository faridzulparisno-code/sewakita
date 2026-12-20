-- SewaKita: jalankan di Supabase > SQL Editor
create table if not exists public.items(
  id bigint generated always as identity primary key,
  name text not null, category text not null,
  price integer not null check(price>=0),
  description text, location text, image_url text,
  available boolean not null default true,
  provider_name text, provider_wa text,
  created_at timestamptz default now());
create table if not exists public.admins(user_id uuid primary key references auth.users(id) on delete cascade);

alter table public.items enable row level security;
alter table public.admins enable row level security;
create or replace function public.is_admin() returns boolean language sql security definer set search_path=public as
$$ select exists(select 1 from public.admins where user_id=auth.uid()) $$;

create policy "items_read" on public.items for select using(true);
create policy "items_insert" on public.items for insert to authenticated with check(public.is_admin());
create policy "items_update" on public.items for update to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "items_delete" on public.items for delete to authenticated using(public.is_admin());
create policy "admins_self" on public.admins for select to authenticated using(user_id=auth.uid());

insert into storage.buckets(id,name,public) values('item-images','item-images',true) on conflict do nothing;
create policy "img_read" on storage.objects for select using(bucket_id='item-images');
create policy "img_insert" on storage.objects for insert to authenticated with check(bucket_id='item-images' and public.is_admin());
create policy "img_update" on storage.objects for update to authenticated using(bucket_id='item-images' and public.is_admin());
create policy "img_delete" on storage.objects for delete to authenticated using(bucket_id='item-images' and public.is_admin());

-- Data simulasi (untuk tugas kuliah)
insert into public.items(name,category,price,description,location,image_url,available,provider_name,provider_wa) values
('Paket Sound System 2000 Watt','Sound System',450000,'Speaker aktif 2 unit, mixer 8 channel, 2 mikrofon wireless dan kabel. Cocok untuk acara hajatan dan gathering.','Jl. Merdeka, Sintang','https://loremflickr.com/640/440/speaker,concert?lock=1',true,'Borneo Sound Pro','6281234567801'),
('Speaker Portable + Mic Karaoke','Sound System',150000,'Speaker bluetooth 12 inci dengan 2 mikrofon. Praktis untuk acara kecil dan kegiatan kampus.','Kapuas Kanan, Sintang','https://loremflickr.com/640/440/karaoke,microphone?lock=2',true,'Borneo Sound Pro','6281234567801'),
('Mixer Audio 12 Channel','Sound System',120000,'Mixer digital 12 channel dengan efek bawaan dan kabel lengkap.','Jl. Merdeka, Sintang','https://loremflickr.com/640/440/audio,mixer?lock=3',false,'Borneo Sound Pro','6281234567801'),
('Tenda Pesta 4x6 Meter','Tenda dan Kursi',300000,'Tenda kerucut rangka besi dengan terpal tebal. Sudah termasuk pemasangan di area kota.','Jl. Oevang Oerai, Sintang','https://loremflickr.com/640/440/party,tent?lock=4',true,'Sintang Event Rental','6281234567802'),
('Kursi Plastik (paket 50 unit)','Tenda dan Kursi',200000,'Kursi plastik kokoh dan bersih, harga untuk 50 unit per hari.','Jl. Oevang Oerai, Sintang','https://loremflickr.com/640/440/plastic,chairs?lock=5',true,'Sintang Event Rental','6281234567802'),
('Meja Lipat Panjang','Tenda dan Kursi',15000,'Meja lipat 180 cm, harga per unit per hari. Cocok untuk prasmanan dan registrasi.','Sintang Kota','https://loremflickr.com/640/440/folding,table?lock=6',true,'Sintang Event Rental','6281234567802'),
('Kamera Mirrorless Sony A6000','Kamera',250000,'Kamera mirrorless 24 MP dengan lensa kit 16-50mm, 2 baterai, dan kartu memori 64GB.','Jl. Sutan Syahrir, Sintang','https://loremflickr.com/640/440/mirrorless,camera?lock=7',true,'Kapuas Kamera','6281234567803'),
('Kamera DSLR Canon 700D','Kamera',200000,'DSLR 18 MP dengan lensa 18-55mm. Cocok untuk dokumentasi acara dan pemula.','Jl. Sutan Syahrir, Sintang','https://loremflickr.com/640/440/dslr,camera?lock=8',false,'Kapuas Kamera','6281234567803'),
('Drone DJI Mini 2','Kamera',350000,'Drone ringan 4K dengan 2 baterai. Cocok untuk foto udara di sekitar Sungai Kapuas.','Jl. Sutan Syahrir, Sintang','https://loremflickr.com/640/440/drone,aerial?lock=9',true,'Kapuas Kamera','6281234567803'),
('Tenda Camping Kapasitas 4 Orang','Perlengkapan Camping',75000,'Tenda dome double layer anti air, mudah dipasang. Cocok untuk wisata alam dan camping.','Jl. Pramuka, Sintang','https://loremflickr.com/640/440/camping,tent?lock=10',true,'Rimba Outdoor Sintang','6281234567804'),
('Carrier 60 Liter','Perlengkapan Camping',50000,'Tas gunung 60 liter dengan rain cover dan punggung empuk.','Jl. Pramuka, Sintang','https://loremflickr.com/640/440/hiking,backpack?lock=11',true,'Rimba Outdoor Sintang','6281234567804'),
('Sleeping Bag + Matras','Perlengkapan Camping',35000,'Sleeping bag hangat dan matras gulung, harga per set per hari.','Jl. Pramuka, Sintang','https://loremflickr.com/640/440/sleeping,bag,camping?lock=12',true,'Rimba Outdoor Sintang','6281234567804'),
('Proyektor LCD 3500 Lumens','Peralatan Elektronik',150000,'Proyektor HDMI dengan layar tripod 70 inci. Untuk seminar, rapat, dan nonton bareng.','Jl. Lintas Melawi, Sintang','https://loremflickr.com/640/440/projector,presentation?lock=13',true,'Elektro Jaya Sintang','6281234567805'),
('Genset Silent 2000 Watt','Peralatan Elektronik',250000,'Genset senyap berbahan bakar bensin untuk acara luar ruangan. BBM ditanggung penyewa.','Jl. Lintas Melawi, Sintang','https://loremflickr.com/640/440/generator,portable?lock=14',true,'Elektro Jaya Sintang','6281234567805'),
('Lampu Sorot LED + Stand','Peralatan Elektronik',60000,'Lampu LED 100 watt dengan tripod, harga per unit per hari.','Jl. Lintas Melawi, Sintang','https://loremflickr.com/640/440/led,floodlight?lock=15',true,'Elektro Jaya Sintang','6281234567805');

-- Setelah membuat user admin di Authentication > Users, jalankan (ganti email):
-- insert into public.admins(user_id) select id from auth.users where email='admin@contoh.com';
