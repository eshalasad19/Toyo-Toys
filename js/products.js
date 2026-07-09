/* =========================================================
   TOYO TOYS — CENTRAL PRODUCT CATALOG
   -----------------------------------------------------------
   Every product on the website is defined ONCE here.
   All pages (Home, All Toys, Boys, Girls, Baby, Learning,
   New Arrivals) read from this single source and render
   their product cards dynamically with render-products.js.

   To add / edit / remove a product in the future, you only
   ever need to touch THIS file — no page needs to be edited.

   Fields:
   id        -> unique string, never change once products exist
                (cart/wishlist use this to identify items)
   name      -> product title shown on the card
   category  -> "baby" | "boys" | "girls" | "learning" | "featured"
   price     -> original price (number, USD)
   salePrice -> discounted price shown to the customer
   image     -> path to image, relative to the SITE ROOT
                (e.g. "img/baby1.jpg") so it works from any page
   isNew     -> true if it should also appear on New Arrivals
========================================================= */

const TOYO_PRODUCTS = [

  /* ---------------- BABY TOYS ---------------- */
  { id: "baby-01", name: "Soft Plush Bunny",          category: "baby", price: 15, salePrice: 12, image: "img/baby1.jpg" },
  { id: "baby-02", name: "Rainbow Stacking Rings",    category: "baby", price: 12, salePrice: 10, image: "img/baby2.jpg" },
  { id: "baby-03", name: "Musical Baby Mobile",       category: "baby", price: 22, salePrice: 18, image: "img/baby3.jpg" },
  { id: "baby-04", name: "Teething Ring Set",         category: "baby", price: 8,  salePrice: 6,  image: "img/baby4.jpg" },
  { id: "baby-05", name: "Soft Cloth Picture Book",   category: "baby", price: 10, salePrice: 8,  image: "img/baby5.jpg" },
  { id: "baby-06", name: "Baby Rattle Set",           category: "baby", price: 9,  salePrice: 7,  image: "img/baby6.jpg" },
  { id: "baby-07", name: "Activity Play Gym",         category: "baby", price: 35, salePrice: 28, image: "img/baby7.jpg" },
  { id: "baby-08", name: "Squishy Sensory Ball",      category: "baby", price: 7,  salePrice: 5,  image: "img/baby8.jpg" },
  { id: "baby-09", name: "Wooden Shape Sorter",       category: "baby", price: 18, salePrice: 15, image: "img/baby9.jpg" },
  { id: "baby-10", name: "Cuddle Buddy Teddy Bear",   category: "baby", price: 20, salePrice: 16, image: "img/baby10.jpg" },
  { id: "baby-11", name: "Baby Walker Toy",           category: "baby", price: 40, salePrice: 34, image: "img/baby11.jpg" },
  { id: "baby-12", name: "Bath Time Squirters",       category: "baby", price: 9,  salePrice: 7,  image: "img/baby12.jpg" },

  /* ---------------- BOYS TOYS ---------------- */
  { id: "boys-01", name: "Remote Control Race Car",   category: "boys", price: 25, salePrice: 20, image: "img/boy1.jfif" },
  { id: "boys-02", name: "Superhero Action Figure",   category: "boys", price: 14, salePrice: 11, image: "img/boy2.jpg" },
  { id: "boys-03", name: "Dinosaur Adventure Set",    category: "boys", price: 18, salePrice: 15, image: "img/boy3.jfif" },
  { id: "boys-04", name: "Building Blocks Set",       category: "boys", price: 20, salePrice: 18, image: "img/1.jfif",  isNew: true },
  { id: "boys-05", name: "Toy Robot with Lights",     category: "boys", price: 24, salePrice: 20, image: "img/2.jfif",  isNew: true },
  { id: "boys-06", name: "Space Explorer Rocket",     category: "boys", price: 16, salePrice: 13, image: "img/8.jfif",  isNew: true },
  { id: "boys-07", name: "Ninja Warrior Figure Set",  category: "boys", price: 13, salePrice: 10, image: "img/9.jfif",  isNew: true },
  { id: "boys-08", name: "Construction Vehicle Set",  category: "boys", price: 22, salePrice: 18, image: "img/10.jfif", isNew: true },
  { id: "boys-09", name: "Football Skills Trainer Kit", category: "boys", price: 17, salePrice: 14, image: "img/11.jfif", isNew: true },
  { id: "boys-10", name: "Race Track Playset",        category: "boys", price: 30, salePrice: 25, image: "img/15.jfif", isNew: true },
  { id: "boys-11", name: "Toy Tool Workbench",        category: "boys", price: 28, salePrice: 23, image: "img/17.jfif", isNew: true },
  { id: "boys-12", name: "Walkie Talkie Set",         category: "boys", price: 19, salePrice: 16, image: "img/20.jfif", isNew: true },
  { id: "boys-13", name: "Adventure Explorer Kit",    category: "boys", price: 26, salePrice: 22, image: "img/19.jfif", isNew: true },

  /* ---------------- GIRLS TOYS ---------------- */
  { id: "girls-01", name: "Princess Doll Set",        category: "girls", price: 20, salePrice: 17, image: "img/3.jfif",  isNew: true },
  { id: "girls-02", name: "Fashion Dress-Up Trunk",   category: "girls", price: 26, salePrice: 22, image: "img/4.jfif" },
  { id: "girls-03", name: "Tea Party Play Set",       category: "girls", price: 12, salePrice: 9,  image: "img/5.jfif",  isNew: true },
  { id: "girls-04", name: "Unicorn Plush Toy",        category: "girls", price: 16, salePrice: 13, image: "img/6.jfif",  isNew: true },
  { id: "girls-05", name: "Jewelry Making Kit",       category: "girls", price: 14, salePrice: 11, image: "img/7.jfif",  isNew: true },
  { id: "girls-06", name: "Doll House Playset",       category: "girls", price: 45, salePrice: 38, image: "img/12.jfif", isNew: true },
  { id: "girls-07", name: "Butterfly Craft Kit",      category: "girls", price: 11, salePrice: 9,  image: "img/13.jfif", isNew: true },
  { id: "girls-08", name: "Mermaid Doll Collection",  category: "girls", price: 19, salePrice: 16, image: "img/14.jfif", isNew: true },
  { id: "girls-09", name: "Rainbow Hair Salon Set",   category: "girls", price: 23, salePrice: 19, image: "img/16.jfif", isNew: true },
  { id: "girls-10", name: "Ballerina Music Box",      category: "girls", price: 21, salePrice: 17, image: "img/18.jfif", isNew: true },
  { id: "girls-11", name: "Fairy Wings & Wand Set",   category: "girls", price: 15, salePrice: 12, image: "img/girl.jfif" },
  { id: "girls-12", name: "Sparkle Craft Studio",     category: "girls", price: 24, salePrice: 20, image: "img/21.jfif", isNew: true },

  /* ---------------- LEARNING TOYS ---------------- */
  { id: "learn-01", name: "Alphabet Learning Puzzle",       category: "learning", price: 14, salePrice: 11, image: "img/lerning1.jfif" },
  { id: "learn-02", name: "Number Counting Blocks",         category: "learning", price: 12, salePrice: 10, image: "img/lerning2.jfif" },
  { id: "learn-03", name: "Shape Sorting Cube",             category: "learning", price: 13, salePrice: 10, image: "img/lerning3.jfif" },
  { id: "learn-04", name: "Interactive Learning Tablet",    category: "learning", price: 45, salePrice: 38, image: "img/lerning4.jfif" },
  { id: "learn-05", name: "Science Discovery Kit",          category: "learning", price: 30, salePrice: 25, image: "img/lerning5.jfif" },
  { id: "learn-06", name: "World Map Puzzle",               category: "learning", price: 16, salePrice: 13, image: "img/lerning6.jfif" },
  { id: "learn-07", name: "Coding Robot for Kids",          category: "learning", price: 55, salePrice: 46, image: "img/lerning7.jfif" },
  { id: "learn-08", name: "Magnetic Letter Board",          category: "learning", price: 18, salePrice: 15, image: "img/lerning8.jfif" },
  { id: "learn-09", name: "STEM Building Kit",              category: "learning", price: 28, salePrice: 23, image: "img/lerning9.jfif" },
  { id: "learn-10", name: "Memory Match Game",              category: "learning", price: 10, salePrice: 8,  image: "img/lerning10.jfif" },
  { id: "learn-11", name: "Musical Instrument Learning Set",category: "learning", price: 20, salePrice: 17, image: "img/lerning11.jfif" },
  { id: "learn-12", name: "Reading Flash Cards Set",        category: "learning", price: 9,  salePrice: 7,  image: "img/lerning12.jfif" },
  { id: "learn-13", name: "Puzzle Master Challenge",        category: "learning", price: 17, salePrice: 14, image: "img/22.jfif", isNew: true },

  /* ---------------- FEATURED / NEW ARRIVAL EXCLUSIVES ---------------- */
  { id: "feat-01", name: "Limited Edition Toy Bundle",  category: "featured", price: 20, salePrice: 18, image: "img/Untitleddesign_11_74fc296a-66ac-4baf-9cad-b9dad134c1ef.webp", isNew: true },
  { id: "feat-02", name: "Deluxe Toy Gift Box",         category: "featured", price: 24, salePrice: 20, image: "img/download.jpg", isNew: true },
  { id: "feat-03", name: "Exclusive Starter Toy Set",   category: "featured", price: 22, salePrice: 19, image: "img/images.jpg", isNew: true },

];

/* Quick helper functions used by render-products.js and cart.js */
const TOYO_CATALOG = {
  all: () => TOYO_PRODUCTS,
  byCategory: (cat) => TOYO_PRODUCTS.filter(p => p.category === cat),
  newArrivals: () => TOYO_PRODUCTS.filter(p => p.isNew),
  byId: (id) => TOYO_PRODUCTS.find(p => p.id === id),
};
