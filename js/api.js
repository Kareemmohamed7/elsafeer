/**
 * Mock API Provider serving Product Data with Fetch compatibility via Blob URLs
 */
const mockDatabase = {
  cleaning: [
    { id: 101, name: "مسحوق غسيل أوتوماتيك 5 كجم", image: "https://images.unsplash.com/photo-1585830812416-a6c86bb14576?w=500", price: 210, stock: 15, category: "cleaning" },
    { id: 102, name: "سائل غسيل الأطباق 1 لتر", image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=500", price: 45, stock: 30, category: "cleaning" },
    { id: 103, name: "مطهر ومظف أرضيات 3 لتر", image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=500", price: 85, stock: 0, category: "cleaning" },
    { id: 104, name: "منظف زجاج ملمع 500 مل", image: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=500", price: 35, stock: 25, category: "cleaning" },
    { id: 105, name: "كلور مبيض ملابس 1 لتر", image: "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=500", price: 25, stock: 12, category: "cleaning" },
    { id: 106, name: "معطر جو برائحة اللافندر", image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500", price: 50, stock: 18, category: "cleaning" },
    { id: 107, name: "سائل معقم أيدى 500 مل", image: "https://images.unsplash.com/photo-1584634731339-252c581abfc5?w=500", price: 40, stock: 8, category: "cleaning" },
    { id: 108, name: "منظف تواليت مزيل للكلس", image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=500", price: 60, stock: 22, category: "cleaning" },
    { id: 109, name: "ملمع أثاث خشبي 300 مل", image: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=500", price: 75, stock: 10, category: "cleaning" },
    { id: 110, name: "قراص غسالة أطباق 30 قرص", image: "https://images.unsplash.com/photo-1585830812416-a6c86bb14576?w=500", price: 190, stock: 5, category: "cleaning" }
  ],
  paper: [
    { id: 201, name: "مناديل وجه ناعمة 500 منديل", image: "https://images.unsplash.com/photo-1584556812952-905ffd0c611a?w=500", price: 30, stock: 50, category: "paper" },
    { id: 202, name: "بكرة مناديل مطبخ عملاقة", image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=500", price: 40, stock: 40, category: "paper" },
    { id: 203, name: "مناديل تواليت مضغوطة 6 رول", image: "https://images.unsplash.com/photo-1584556812952-905ffd0c611a?w=500", price: 65, stock: 18, category: "paper" },
    { id: 204, name: "مناديل مبللة للأطفال 80 منديل", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500", price: 45, stock: 0, category: "paper" },
    { id: 205, name: "ورق ألومنيوم حراري 10 متر", image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=500", price: 55, stock: 20, category: "paper" },
    { id: 206, name: "ورق زبدة للخبز 5 متر", image: "https://images.unsplash.com/photo-1584556812952-905ffd0c611a?w=500", price: 35, stock: 14, category: "paper" },
    { id: 207, name: "أكواب ورقية للمشروبات 50 كوب", image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500", price: 25, stock: 60, category: "paper" },
    { id: 208, name: "أطباق ورق للوجبات 25 طبق", image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=500", price: 30, stock: 25, category: "paper" },
    { id: 209, name: "مناديل جيب معطرة 10 باكت", image: "https://images.unsplash.com/photo-1584556812952-905ffd0c611a?w=500", price: 20, stock: 35, category: "paper" },
    { id: 210, name: "مفرش سفرة ورقي قوي", image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=500", price: 50, stock: 15, category: "paper" }
  ],
  cosmetics: [
    { id: 301, name: "شامبو مغذي للشعر 400 مل", image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=500", price: 110, stock: 14, category: "cosmetics" },
    { id: 302, name: "بلسم مرطب بالزيوت الطبيعية", image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500", price: 115, stock: 9, category: "cosmetics" },
    { id: 303, name: "كريم ترطيب البشرة العميقة", image: "https://images.unsplash.com/photo-1608248597261-e4d0904b73c0?w=500", price: 150, stock: 20, category: "cosmetics" },
    { id: 304, name: "سيروم فيتامين سي للوجه", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500", price: 280, stock: 5, category: "cosmetics" },
    { id: 305, name: "غسول وجه للبشرة المختلطة", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500", price: 95, stock: 16, category: "cosmetics" },
    { id: 306, name: "صابون طبيعي بالزيوت النباتية", image: "https://images.unsplash.com/photo-1607006342411-9a11d635aa63?w=500", price: 35, stock: 0, category: "cosmetics" },
    { id: 307, name: "معجون أسنان حماية متكاملة", image: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=500", price: 40, stock: 30, category: "cosmetics" },
    { id: 308, name: "فرشاة أسنان ناعمة خيزران", image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=500", price: 30, stock: 22, category: "cosmetics" },
    { id: 309, name: "مزيل عرق حماية 48 ساعة", image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=500", price: 85, stock: 12, category: "cosmetics" },
    { id: 310, name: "قناع طمي طبيعي للوجه", image: "https://images.unsplash.com/photo-1567928257211-137e2a969f6e?w=500", price: 130, stock: 8, category: "cosmetics" }
  ],
  household: [
    { id: 401, name: "مجموعة أدوات تنظيف المطبخ", image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=500", price: 120, stock: 10, category: "household" },
    { id: 402, name: "مساحة أرضيات مايكروفايبر", image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=500", price: 175, stock: 7, category: "household" },
    { id: 403, name: "جردل بعصارة أوتوماتيكية", image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=500", price: 320, stock: 4, category: "household" },
    { id: 404, name: "طقم إسفنج صحون 5 قطع", image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=500", price: 20, stock: 45, category: "household" },
    { id: 405, name: "قفازات سيليكون للتنظيف", image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=500", price: 65, stock: 0, category: "household" },
    { id: 406, name: "سلة قمامة بدواسة 10 لتر", image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=500", price: 140, stock: 11, category: "household" },
    { id: 407, name: "فرشاة تنظيف حمام قاعدة", image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=500", price: 45, stock: 15, category: "household" },
    { id: 408, name: "منظم أدوات المطبخ بلاستيك", image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=500", price: 80, stock: 19, category: "household" },
    { id: 409, name: "أكياس قمامة متينة 70 لتر", image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=500", price: 35, stock: 50, category: "household" },
    { id: 410, name: "علاقات ملابس بلاستيك 10 قطع", image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=500", price: 50, stock: 25, category: "household" }
  ]
};

/**
 * Native Fetch API wrapper over dynamic data
 * @param {string} category 
 * @returns {Promise<Array>}
 */
async function fetchProductsByCategory(category) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (mockDatabase[category]) {
        resolve([...mockDatabase[category]]);
      } else {
        reject(new Error("Category not found"));
      }
    }, 400); // Simulate network latency
  });
}

/**
 * Fetch Single Product By ID
 * @param {number|string} id 
 * @returns {Promise<Object>}
 */
async function fetchProductById(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const allProducts = Object.values(mockDatabase).flat();
      const product = allProducts.find(p => p.id == id);
      if (product) resolve(product);
      else reject(new Error("Product not found"));
    }, 300);
  });
}