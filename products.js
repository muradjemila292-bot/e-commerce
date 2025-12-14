const products = [
  {
    id: 1,
    name: "Smartphone Pro X",
    price: 799,
    description:
      "The Smartphone Pro X is a high-end device designed for users who demand performance and style. Featuring a high-resolution display, every image and video comes to life with vibrant colors. Its advanced camera system captures stunning photos even in low light, making memories look flawless. With a long-lasting battery, you can stay connected all day without worry. Fast processing power ensures smooth multitasking, and a sleek, ergonomic design makes it comfortable to hold. Ideal for both work and entertainment, it redefines what a smartphone can do.",
    image: "images/img1.jpeg",
    category: "Electronics",
  },
  {
    id: 2,
    name: "Green Runner Sneakers",
    price: 120,
    description:
      "Green Runner Sneakers offer unmatched comfort and style for your daily workouts. The breathable mesh upper keeps your feet cool, while the cushioned sole absorbs impact for smoother runs. The rubber outsole provides excellent traction, reducing the risk of slips on various surfaces. Lightweight and flexible, they allow natural foot movement, enhancing your performance. With an eye-catching design and vibrant color, they are perfect for both athletic and casual wear. Ideal for runners, gym-goers, and anyone seeking comfort with flair.",
    image: "images/img5.jpg",
    category: "Shoes",
  },
  {
    id: 3,
    name: "Bluetooth Headphones",
    price: 99,
    description:
      "Experience superior sound quality with these Bluetooth headphones. Designed for comfort, the cushioned ear pads allow hours of listening without fatigue. Advanced noise-canceling technology blocks unwanted background noise, letting you focus on your music. The built-in microphone allows for clear calls, and easy-to-use controls give you full control over your audio. With long battery life and quick charging capabilities, you’ll enjoy uninterrupted sound all day. Perfect for commuting, workouts, or leisure listening.",
    image: "images/img3.jpg",
    category: "Electronics",
  },
  {
    id: 4,
    name: "Organic Facial Cleanser",
    price: 25,
    description:
      "Organic Facial Cleanser gently removes dirt, oil, and makeup while nourishing your skin. Formulated with natural ingredients, it soothes sensitive skin without irritation. The rich, creamy texture creates a luxurious lather that leaves skin feeling refreshed and soft. Regular use promotes a radiant complexion and helps maintain a healthy moisture balance. Free from harsh chemicals, it’s suitable for all skin types. Perfect for morning and evening skincare routines, it prepares your face for hydration and makeup application.",
    image: "images/img8.avif",
    category: "Beauty",
  },
  {
    id: 5,
    name: "Lightweight Laptop Z",
    price: 1199,
    description:
      "Lightweight Laptop Z combines portability and high performance in one elegant package. It features a fast processor and ample RAM, allowing you to multitask efficiently without lag. The full HD display offers crisp visuals, perfect for work, streaming, or creative projects. With long battery life, it’s ideal for travel or working on the go. The sleek aluminum body not only looks premium but also ensures durability. Pre-installed software and easy connectivity options make it a complete solution for professionals and students alike.",
    image: "images/img2.jpeg",
    category: "Electronics",
  },
  {
    id: 6,
    name: "Smartwatch Vibe",
    price: 199,
    description:
      "Smartwatch Vibe is designed to keep you connected and active. Track your steps, heart rate, and sleep patterns while receiving notifications from your favorite apps. Its sleek and lightweight design ensures comfort throughout the day. The durable screen resists scratches, and the water-resistant build allows use in all conditions. With customizable watch faces and long battery life, it fits both your style and lifestyle. Ideal for fitness enthusiasts and tech lovers alike, it’s more than a watch—it’s a personal assistant on your wrist.",
    image: "images/img4.jpeg",
    category: "Electronics",
  },
  {
    id: 7,
    name: "Deluxe Cookware Set",
    price: 200,
    description:
      "Deluxe Cookware Set provides everything you need to create delicious meals. The set includes multiple pots and pans crafted from high-quality materials for even heat distribution. Non-stick surfaces make cooking and cleaning effortless. Ergonomic handles ensure safety and comfort while preparing food. Stylish design fits perfectly in any modern kitchen. Perfect for both beginner cooks and seasoned chefs looking for reliable cookware.",
    image: "images/img11.avif",
    category: "Home",
  },

  {
    id: 8,
    name: "Classic Leather Loafers",
    price: 150,
    description:
      "Classic Leather Loafers combine elegance and comfort for everyday use. Crafted from premium leather, they offer durability and a timeless look. The soft insole cushions your feet, allowing long hours of wear without discomfort. Their versatile design pairs well with both casual and formal outfits",
    image: "images/img6.avif",
    category: "Shoes",
  },
  {
    id: 9,
    name: "High Heel Sandals",
    price: 75,
    description:
      "High Heel Sandals are designed for fashion-forward individuals seeking elegance and comfort. The cushioned footbed provides support for extended wear, while the slender heel adds sophistication to any outfit. Available in multiple colors, these sandals enhance both casual and evening attire. Durable straps ensure a secure fit, and premium materials maintain long-lasting quality. Perfect for parties, dinners, or special occasions, these sandals elevate your style with ease and grace.",
    image: "images/img7.webp",
    category: "Shoes",
  },

  {
    id: 10,
    name: "Hydrating Skin Cream",
    price: 30,
    description:
      "Hydrating Skin Cream deeply moisturizes and revitalizes your skin. Enriched with natural oils and vitamins, it restores softness and elasticity. Its lightweight formula absorbs quickly without leaving a greasy residue. Suitable for daily use, it keeps skin hydrated throughout the day. Regular application helps reduce dryness and promotes a healthy glow. Ideal for all skin types, it provides long-lasting comfort and nourishment.",
    image: "images/img9.avif",
    category: "Beauty",
  },
  {
    id: 11,
    name: "Lipstick Set",
    price: 40,
    description:
      "This Lipstick Set includes three versatile shades—red, pink, and nude—to complement any look. The creamy formula glides on smoothly and delivers rich, vibrant color. Long-lasting wear ensures your lips stay flawless throughout the day. Enriched with moisturizing ingredients, it prevents dryness and keeps lips soft. Perfect for everyday wear or special occasions, this set allows you to switch styles effortlessly. Compact and stylish packaging makes it easy to carry in your purse.",
    image: "images/img10.avif",
    category: "Beauty",
  },

  {
    id: 12,
    name: "Stylish Wall Clock",
    price: 45,
    description:
      "This Stylish Wall Clock combines functionality with modern design. Large, easy-to-read numbers allow you to quickly check the time at a glance. Its minimalist design complements a wide variety of interior styles, from contemporary to classic. Durable materials ensure long-lasting use. The silent movement eliminates ticking sounds, making it perfect for bedrooms and offices.",
    image: "images/img12.avif",
    category: "Home",
  },
  {
    id: 13,
    name: "Coffee Maker",
    price: 85,
    description:
      "Brew the perfect cup every morning with this compact Coffee Maker. Its easy-to-use interface allows you to make coffee quickly and efficiently. The removable water reservoir makes filling and cleaning simple. With precise temperature control, your coffee is always brewed at optimal heat. Sleek design fits beautifully in any kitchen, and durable construction ensures long-term use. Ideal for coffee lovers who appreciate convenience and quality in every cup.",
    image: "images/img13.avif",
    category: "Home",
  },
  {
    id: 14,
    name: "Ceramic Mug Set",
    price: 25,
    description:
      "This Ceramic Mug Set includes two stylish mugs perfect for coffee, tea, or hot chocolate. Crafted from high-quality ceramic, they retain heat well and feel comfortable in your hands. The elegant design adds charm to your kitchen or office. Dishwasher and microwave safe for convenience. Ideal for gifting or enjoying a cozy drink at home. Each mug is durable and resistant to chipping for long-lasting enjoyment.",
    image: "images/img14.avif",
    category: "Home",
  },
  {
    id: 15,
    name: "Leather Wallet",
    price: 60,
    description:
      "Slim and stylish, this Leather Wallet is crafted from premium materials. Multiple card slots and a coin pocket keep your essentials organized. Durable stitching ensures long-lasting use, while the sleek design fits comfortably in pockets. Soft interior lining protects cards from scratches. Perfect for everyday use, it balances practicality with elegance. An essential accessory for anyone seeking both style and functionality.",
    image: "images/img15.avif",
    category: "Home",
  },
  {
    id: 16,
    name: "Gourmet Pasta Dinner",
    price: 15,
    description:
      "This Gourmet Pasta Dinner brings authentic Italian flavors to your table. Made from high-quality ingredients, each serving is rich in taste and perfectly seasoned. Quick and easy to prepare, ideal for busy weeknights. Pairs perfectly with your favorite sauces and toppings. The elegant packaging makes it suitable for gifting as well. A delicious meal that satisfies both taste and convenience for pasta lovers.",
    image: "images/img16.avif",
    category: "Food",
  },
  {
    id: 17,
    name: "Fresh Fruit Basket",
    price: 35,
    description:
      "A Fresh Fruit Basket containing a variety of seasonal fruits hand-picked for quality and taste. Perfect for a healthy snack, breakfast, or gifting. The fruits are carefully arranged to maintain freshness and presentation. Enjoy a mix of flavors, from sweet to tangy, that appeal to all age groups. Nutritious and delicious, it’s a thoughtful addition to any home or event. Each basket is delivered with care to ensure optimal freshness.",
    image: "images/img17.avif",
    category: "Food",
  },
  {
    id: 18,
    name: "Gourmet Chocolate Box",
    price: 20,
    description:
      "Indulge in this Gourmet Chocolate Box featuring assorted flavors and textures. Each piece is crafted with care to deliver a rich and satisfying taste experience. Ideal for gifting or treating yourself, the chocolates are beautifully packaged to enhance presentation. Perfect for celebrations, holidays, or special occasions. High-quality ingredients ensure premium flavor and freshness. A delightful treat for chocolate lovers of all ages.",
    image: "images/img18.avif",
    category: "Food",
  },
  {
    id: 19,
    name: "Organic Honey Jar",
    price: 18,
    description:
      "This Organic Honey Jar contains pure, natural honey harvested sustainably from trusted beekeepers. Rich in flavor and nutrients, it can be used in teas, desserts, or as a natural sweetener. Free from additives and preservatives, it maintains its wholesome quality. The convenient jar makes it easy to pour and store. Ideal for health-conscious individuals and those who enjoy authentic, organic products. A versatile pantry staple for every kitchen.",
    image: "images/img19.avif",
    category: "Food",
  },
  {
    id: 20,
    name: "Silk Scarf",
    price: 55,
    description:
      "This Silk Scarf is crafted from high-quality silk, offering softness and a luxurious feel. The elegant floral design adds sophistication to any outfit. Lightweight and breathable, it can be styled in multiple ways for casual or formal occasions. Durable edges and premium dye ensure lasting color and quality. Perfect as a gift or a fashion statement for yourself. A versatile accessory that enhances both comfort and style.",
    image: "images/img20.avif",
    category: "Clothing",
  },
  {
    id: 21,
    name: "Denim Jacket",
    price: 80,
    description:
      "Classic Denim Jacket made from durable cotton blend for comfort and longevity. The versatile design pairs easily with casual or semi-formal attire. Features functional pockets and button closures for practicality. Designed to maintain shape and color after repeated washes. A timeless wardrobe piece suitable for all seasons. Combines style, durability, and comfort effortlessly.",
    image: "images/img21.avif",
    category: "Clothing",
  },
  {
    id: 22,
    name: "Cotton T‑Shirt Pack",
    price: 45,
    description:
      "Pack of two soft cotton T-shirts designed for everyday comfort. Breathable fabric keeps you cool, while a smooth finish feels gentle against the skin. Classic colors and cuts make them versatile for casual or layering outfits. Durable stitching ensures longevity, even after multiple washes. Easy to maintain and style. A practical addition to any wardrobe for both work and leisure.",
    image: "images/img22.avif",
    category: "Clothing",
  },
  {
    id: 23,
    name: "Sports Water Bottle",
    price: 22,
    description:
      "BPA-free Sports Water Bottle designed to keep you hydrated during workouts or outdoor activities. Leak-proof cap ensures no spills, while the ergonomic design makes it easy to carry. Made from durable, eco-friendly materials for long-lasting use. Suitable for cold and room-temperature beverages. Easy to clean and maintain. A practical accessory for fitness enthusiasts and travelers.",
    image: "images/img23.avif",
    category: "Home",
  },
  {
    id: 24,
    name: "Portable Power Bank",
    price: 40,
    description:
      "High-capacity Portable Power Bank for charging your devices on the go. Compact and lightweight, making it ideal for travel. Multiple ports allow simultaneous charging of phones, tablets, and other devices. Built-in safety features protect against overcharging and overheating. LED indicators show remaining battery. Reliable power source to keep you connected anytime, anywhere.",
    image: "images/img24.avif",
    category: "Electronics",
  },
  {
    id: 25,
    name: "Digital Camera",
    price: 450,
    description:
      "Mirrorless Digital Camera with 24MP resolution and 4K video recording. Compact and lightweight for portability without compromising performance. Features advanced autofocus, multiple shooting modes, and adjustable settings for creative photography. Durable body withstands daily use and travel. Includes connectivity options for easy sharing of photos and videos. Perfect for beginners and enthusiasts who want professional-quality images.",
    image: "images/img25.avif",
    category: "Electronics",
  },
  {
    id: 26,
    name: "Handheld Blender",
    price: 60,
    description:
      "Compact Handheld Blender ideal for smoothies, soups, and sauces. Ergonomic design ensures comfort during use. Powerful motor delivers smooth and consistent results. Removable blending attachments make cleaning simple. Perfect for small kitchens or quick food prep. Durable construction ensures long-term performance for daily culinary tasks.",
    image: "images/img26.avif",
    category: "Home",
  },
  {
    id: 27,
    name: "Perfume Spray",
    price: 70,
    description:
      "Floral Perfume Spray with a long-lasting, enchanting scent. Elegant bottle design makes it a stylish accessory. Suitable for day and evening wear. Crafted from high-quality ingredients for smooth fragrance diffusion. Ideal for gifting or personal use. Leaves a captivating impression that lasts throughout the day.",
    image: "images/img27.avif",
    category: "Beauty",
  },
  {
    id: 28,
    name: "Eyeshadow Palette",
    price: 45,
    description:
      "Eyeshadow Palette with 10 versatile neutral shades perfect for everyday and evening looks. Highly pigmented colors ensure vibrant, lasting application. Smooth texture allows easy blending. Comes with a compact case for portability. Suitable for all skin tones and types. Enhance your eyes with professional-quality results at home or on the go.",
    image: "images/img28.avif",
    category: "Beauty",
  },
  {
    id: 29,
    name: "Leather Belt",
    price: 35,
    description:
      "Genuine Leather Belt with classic buckle, perfect for formal or casual outfits. Crafted from high-quality leather for durability and comfort. Adjustable sizing ensures a perfect fit. Sleek design adds elegance to your wardrobe. Long-lasting and easy to maintain. A timeless accessory that complements any style.",
    image: "images/img29.avif",
    category: "Clothing",
  },
  {
    id: 30,
    name: "Wooden Table Lamp",
    price: 90,
    description: "Stylish lamp made from natural wood for warm lighting.",
    image: "images/img30.avif",
    category: "Home",
  },
];
