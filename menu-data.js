// menu-data.js — all 36 Baked Bliss menu items
var MENU_DATA = [
  // ---- Breads (6 items) ----
  { id:'b1', category:'Breads', name:'Classic Sourdough', desc:'Slow-fermented, wild yeast, crispy crust', price:8.00, img:'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=600&q=80' },
  { id:'b2', category:'Breads', name:'Brioche Loaf', desc:'Buttery, pillowy, golden-baked', price:9.00, img:'https://images.unsplash.com/photo-1620921568790-c1cf8984624c?w=600&q=80' },
  { id:'b3', category:'Breads', name:'French Baguette', desc:'Crackly crust, airy crumb', price:5.00, img:'https://images.unsplash.com/photo-1568471173242-461f0a730452?w=600&q=80' },
  { id:'b4', category:'Breads', name:'Whole Wheat Loaf', desc:'Nutty, hearty, stone-ground flour', price:7.00, img:'https://images.unsplash.com/photo-1598373182133-52452f7691ef?w=600&q=80' },
  { id:'b5', category:'Breads', name:'Dark Rye', desc:'Dense, tangy, seeded crust', price:8.00, img:'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80' },
  { id:'b6', category:'Breads', name:'Rosemary Focaccia', desc:'Olive oil-drenched, herb-topped', price:10.00, img:'https://images.unsplash.com/photo-1619452357216-e88ca8119eeb?w=600&q=80' },
  // ---- Croissants (6 items) ----
  { id:'c1', category:'Croissants', name:'Classic Butter', desc:'72-hour laminated dough, perfect layers', price:4.00, img:'https://images.unsplash.com/photo-1599940778173-e276d4acb2bb?w=600&q=80' },
  { id:'c2', category:'Croissants', name:'Almond Cream', desc:'Frangipane-filled, almond-topped', price:5.00, img:'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?w=600&q=80' },
  { id:'c3', category:'Croissants', name:'Dark Chocolate', desc:'Belgian chocolate-filled, dusted', price:5.00, img:'https://images.unsplash.com/photo-1613929231151-d7571591259e?w=600&q=80' },
  { id:'c4', category:'Croissants', name:'Ham & Gruyère', desc:'Savory, melted, golden-baked', price:6.00, img:'https://images.unsplash.com/photo-1765100213033-ce0f38b4f478?w=600&q=80' },
  { id:'c5', category:'Croissants', name:'Matcha Cream', desc:'Japanese matcha pastry cream inside', price:5.50, img:'https://images.unsplash.com/photo-1758634554070-4dfef032369e?w=600&q=80' },
  { id:'c6', category:'Croissants', name:'Raspberry Jam', desc:'House-made raspberry compote', price:5.00, img:'https://images.unsplash.com/photo-1600521853186-93b88b3a07b0?w=600&q=80' },
  // ---- Cakes & Slices (6 items) ----
  { id:'k1', category:'Cakes & Slices', name:'Chocolate Lava Cake', desc:'Warm, gooey center, served with cream', price:7.00, img:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80' },
  { id:'k2', category:'Cakes & Slices', name:'Strawberry Shortcake', desc:'Chantilly cream, fresh strawberries', price:8.00, img:'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80' },
  { id:'k3', category:'Cakes & Slices', name:'Carrot Cake', desc:'Spiced layers, cream cheese frosting', price:6.50, img:'https://images.unsplash.com/photo-1607269832078-1a3bd22a306d?w=600&q=80' },
  { id:'k4', category:'Cakes & Slices', name:'Lemon Tart', desc:'Tangy curd, buttery pastry shell', price:7.00, img:'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=600&q=80' },
  { id:'k5', category:'Cakes & Slices', name:'New York Cheesecake', desc:'Dense, creamy, graham cracker base', price:8.00, img:'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=600&q=80' },
  { id:'k6', category:'Cakes & Slices', name:'Tiramisu Slice', desc:'Espresso-soaked ladyfingers, mascarpone', price:7.50, img:'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80' },
  // ---- Cupcakes (6 items) ----
  { id:'u1', category:'Cupcakes', name:'Vanilla Bean', desc:'Madagascar vanilla, buttercream swirl', price:3.50, img:'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=600&q=80' },
  { id:'u2', category:'Cupcakes', name:'Red Velvet', desc:'Velvety crumb, cream cheese frosting', price:4.00, img:'https://images.unsplash.com/photo-1599785209707-a456fc1337bb?w=600&q=80' },
  { id:'u3', category:'Cupcakes', name:'Salted Caramel', desc:'Caramel filling, sea salt flake topping', price:4.00, img:'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=600&q=80' },
  { id:'u4', category:'Cupcakes', name:'Pistachio Rose', desc:'Pistachio sponge, rose buttercream', price:4.50, img:'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=600&q=80' },
  { id:'u5', category:'Cupcakes', name:'Wild Blueberry', desc:'Blueberry compote, lemon zest frosting', price:3.50, img:'https://images.unsplash.com/photo-1519869325930-281384150729?w=600&q=80' },
  { id:'u6', category:'Cupcakes', name:'Funfetti Confetti', desc:'Rainbow sprinkles inside and out', price:3.50, img:'https://images.unsplash.com/photo-1570145820259-b5b80c5c8bd6?w=600&q=80' },
  // ---- Cookies (6 items) ----
  { id:'o1', category:'Cookies', name:'Chocolate Chip', desc:'Brown butter, two kinds of chocolate', price:2.50, img:'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&q=80' },
  { id:'o2', category:'Cookies', name:'Snickerdoodle', desc:'Cinnamon sugar, chewy center', price:2.50, img:'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=80' },
  { id:'o3', category:'Cookies', name:'Matcha White Choc', desc:'Japanese matcha, white chocolate chips', price:3.00, img:'https://images.unsplash.com/photo-1548365328-8c6db3220e4c?w=600&q=80' },
  { id:'o4', category:'Cookies', name:'Fudge Brownie', desc:'Dense, fudgy, crinkle top', price:3.50, img:'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=600&q=80' },
  { id:'o5', category:'Cookies', name:'Oat Raisin', desc:'Rolled oats, golden raisins, cinnamon', price:2.50, img:'https://images.unsplash.com/photo-1731119417831-623dd3ea8893?w=600&q=80' },
  { id:'o6', category:'Cookies', name:'Espresso Shortbread', desc:'Strong espresso, melt-in-mouth butter', price:3.00, img:'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=80' },
  // ---- Drinks (6 items) ----
  { id:'d1', category:'Drinks', name:'Oat Milk Latte', desc:'Double shot, steamed oat milk', price:5.00, img:'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80' },
  { id:'d2', category:'Drinks', name:'Single Espresso', desc:'Classic, rich, crema-topped', price:3.50, img:'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&q=80' },
  { id:'d3', category:'Drinks', name:'Hot Chocolate', desc:'Belgian dark cocoa, topped with cream', price:4.50, img:'https://images.unsplash.com/photo-1517578239113-b03992dcdd25?w=600&q=80' },
  { id:'d4', category:'Drinks', name:'Chai Latte', desc:'Spiced masala blend, steamed milk', price:5.00, img:'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600&q=80' },
  { id:'d5', category:'Drinks', name:'Matcha Latte', desc:'Ceremonial grade matcha, oat milk', price:5.50, img:'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=600&q=80' },
  { id:'d6', category:'Drinks', name:'Iced Coffee', desc:'Cold brew, simple syrup, oat milk', price:5.00, img:'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80' },
];
