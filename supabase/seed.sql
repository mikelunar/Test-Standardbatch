-- Standard Batch — seed the four house roasts.
-- Run after schema.sql. Safe to re-run: clears and re-inserts.

truncate table public.products restart identity;

insert into public.products
  (number, roast, name, tagline, tags, description, image, accent, accent_to, tag_text, sort_order)
values
  ('01', 'Dark Roast', 'Arabica & Robusta',
   'เข้มเต็มรสชาติ ปลุกความสดชื่นขั้นสุด',
   array['Dark Chocolate', 'Nutty', 'Full Mouthfeel'],
   'คอกาแฟสายดาร์กที่ชอบความเข้มข้น ดื่มเป็นกาแฟนมก็เข้ากันได้อย่างลงตัว บอดี้แน่นเต็มอิ่มทุกจิบ',
   '/uploads/bag-01.png', '#c4362a', '#e05545', '#e89080', 1),

  ('02', 'Medium Roast', 'Arabica 100% Washed',
   'กลมกล่อม ลงตัว ดื่มง่ายได้ทุกวัน',
   array['Nutty', 'Brown Sugar', 'Milk Chocolate', 'Balance'],
   'วันสบาย ๆ ที่ต้องการความผ่อนคลาย รสชาติบาลานซ์ดีเยี่ยม หอมกลิ่นถั่วและช็อกโกแลตนม ตบท้ายด้วยความหวานละมุน',
   '/uploads/bag-02.png', '#d96b25', '#f08545', '#f0a565', 2),

  ('03', 'Medium to Dark', 'Arabica 100% Washed',
   'เข้มข้น นุ่มลึก มิติที่น่าหลงใหล',
   array['Dark Chocolate', 'Nutty', 'Brown Sugar', 'Full Body'],
   'ชอบบอดี้แน่นแต่ยังคงความหวานปลาย รสสัมผัสดาร์กช็อกโกแลตและถั่วที่เด่นชัด ดื่มซ้ำได้ไม่มีเบื่อ',
   '/uploads/bag-03.png', '#8b5229', '#aa6a3a', '#c89565', 3),

  ('04', 'Medium Light', 'Arabica 100% Dry',
   'สดชื่น มีชีวิตชีวา สายสเปเชียลตี้ต้องลอง',
   array['Tropical', 'Dried Fruit', 'Chocolate'],
   'ชอบความฉ่ำเบา ๆ ของผลไม้เมืองร้อนและผลไม้อบแห้ง ผสานความหวานช็อกโกแลตลงตัว สดชื่นมีชีวิตชีวาตลอดวัน',
   '/uploads/bag-04.png', '#6b46a0', '#8b62c0', '#a882e0', 4);
