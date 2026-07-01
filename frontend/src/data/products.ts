export interface Product {
  id: string;
  name: string;
  category: "Shirts" | "T-Shirts" | "Jeans" | "Jackets" | "Hoodies" | "Sneakers" | "Caps";
  price: number;
  originalPrice?: number;
  images: string[];
  sizes: string[];
  colors: string[];
  rating: number;
  reviewCount: number;
  description: string;
  tags: string[];
  inStock: boolean;
}

const apparelSizes = ["XS", "S", "M", "L", "XL", "XXL"];
const sneakerSizes = ["7", "8", "9", "10", "11", "12"];
const capSizes = ["OS"];

export const products: Product[] = [
  {
    "id": "p101",
    "name": "French Toast Brown Cap",
    "category": "Caps",
    "price": 599,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557163/moderno/products/numupxtt8ed9vtwoxshw.jpg"
    ],
    "sizes": capSizes,
    "colors": [
      "#78350f"
    ],
    "rating": 4.8,
    "reviewCount": 88,
    "description": "Classic brown baseball cap with embroidered 'French Toast' detailing.",
    "tags": [
      "new"
    ],
    "inStock": true
  },
  {
    "id": "p102",
    "name": "Blue Ribbed Beanie",
    "category": "Caps",
    "price": 399,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557164/moderno/products/rp01pf4unsld1lew3mxa.jpg"
    ],
    "sizes": capSizes,
    "colors": [
      "#1d4ed8"
    ],
    "rating": 4.6,
    "reviewCount": 42,
    "description": "Comfortable and warm blue ribbed knit beanie.",
    "tags": [
      "trending"
    ],
    "inStock": true
  },
  {
    "id": "p103",
    "name": "Montmartre Paris Black Cap",
    "category": "Caps",
    "price": 499,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557165/moderno/products/ujphqq2ywl5fi3ukknnq.jpg"
    ],
    "sizes": capSizes,
    "colors": [
      "#000000"
    ],
    "rating": 4.7,
    "reviewCount": 56,
    "description": "Black baseball cap featuring 'Montmartre Saint Germain' white text.",
    "tags": [
      "new"
    ],
    "inStock": true
  },
  {
    "id": "p104",
    "name": "Monaco Racing Denim Cap",
    "category": "Caps",
    "price": 549,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557165/moderno/products/r5jp4lv4huf7wfvigto4.jpg"
    ],
    "sizes": capSizes,
    "colors": [
      "#60a5fa"
    ],
    "rating": 4.9,
    "reviewCount": 37,
    "description": "Light blue washed denim cap with 'Monaco Racing History' patch.",
    "tags": [
      "bestseller"
    ],
    "inStock": true
  },
  {
    "id": "p105",
    "name": "NYC Beige Cap",
    "category": "Caps",
    "price": 449,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557166/moderno/products/qbik5xrcatmzxvmcx355.jpg"
    ],
    "sizes": capSizes,
    "colors": [
      "#d1d5db"
    ],
    "rating": 4.5,
    "reviewCount": 29,
    "description": "Classic beige baseball cap with circular 'NYC' patch.",
    "tags": [
      "sale"
    ],
    "inStock": true
  },
  {
    "id": "p106",
    "name": "Brattitude White Cap",
    "category": "Caps",
    "price": 599,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557167/moderno/products/httqgdqxovo83awt8ltc.jpg"
    ],
    "sizes": capSizes,
    "colors": [
      "#ffffff"
    ],
    "rating": 4.8,
    "reviewCount": 61,
    "description": "White baseball cap with bold blue 'Brattitude' cursive embroidery.",
    "tags": [
      "trending"
    ],
    "inStock": true
  },
  {
    "id": "p107",
    "name": "Burgundy Nirvana Hoodie",
    "category": "Hoodies",
    "price": 999,
    "originalPrice": 1299,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557168/moderno/products/bkx7t0ighzqsdwixelbv.jpg",
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557168/moderno/products/xkjkgjr0vzprg6zx37gi.jpg"
    ],
    "sizes": apparelSizes,
    "colors": [
      "#7c2d12"
    ],
    "rating": 4.9,
    "reviewCount": 154,
    "description": "Relaxed-fit burgundy hoodie featuring a white 'Nirvana In Utero' back graphic.",
    "tags": [
      "bestseller",
      "new"
    ],
    "inStock": true
  },
  {
    "id": "p108",
    "name": "Black Fast & Furious Hoodie",
    "category": "Hoodies",
    "price": 899,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557169/moderno/products/cy1vvqihizblbu8emrqs.jpg"
    ],
    "sizes": apparelSizes,
    "colors": [
      "#000000"
    ],
    "rating": 4.7,
    "reviewCount": 92,
    "description": "Heavyweight black hoodie with repeating pink 'Fast & Furious' back graphic.",
    "tags": [
      "trending"
    ],
    "inStock": true
  },
  {
    "id": "p109",
    "name": "White Fast & Furious Hoodie",
    "category": "Hoodies",
    "price": 949,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557170/moderno/products/lg6rppftnpiml2eyoiil.jpg"
    ],
    "sizes": apparelSizes,
    "colors": [
      "#ffffff"
    ],
    "rating": 4.8,
    "reviewCount": 74,
    "description": "Off-white hoodie featuring 'Fast & Furious' car graphic on the back.",
    "tags": [
      "new"
    ],
    "inStock": true
  },
  {
    "id": "p110",
    "name": "Bristol 75 Flame Sweatshirt",
    "category": "Hoodies",
    "price": 799,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557171/moderno/products/js4o1hsu6tydckmb1teu.jpg"
    ],
    "sizes": apparelSizes,
    "colors": [
      "#000000"
    ],
    "rating": 4.6,
    "reviewCount": 43,
    "description": "Black crewneck sweatshirt with 'Bristol 75' front print and flame sleeve detailing.",
    "tags": [
      "trending"
    ],
    "inStock": true
  },
  {
    "id": "p111",
    "name": "Plain Black Crewneck Sweatshirt",
    "category": "Hoodies",
    "price": 699,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557172/moderno/products/d65ohqh76dzyoyabt7ul.jpg"
    ],
    "sizes": apparelSizes,
    "colors": [
      "#000000"
    ],
    "rating": 4.8,
    "reviewCount": 112,
    "description": "Premium minimalist black crewneck sweatshirt in soft brushed fleece.",
    "tags": [
      "bestseller"
    ],
    "inStock": true
  },
  {
    "id": "p112",
    "name": "Plain Cream Crewneck Sweatshirt",
    "category": "Hoodies",
    "price": 699,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557172/moderno/products/tzkwd0p4izdnvxqbdkb4.jpg"
    ],
    "sizes": apparelSizes,
    "colors": [
      "#f3f4f6"
    ],
    "rating": 4.7,
    "reviewCount": 89,
    "description": "Classic cream-colored crewneck sweatshirt, perfect for everyday comfort.",
    "tags": [
      "new"
    ],
    "inStock": true
  },
  {
    "id": "p113",
    "name": "Rust Waffle-Knit Sweater",
    "category": "Hoodies",
    "price": 849,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557173/moderno/products/p5qzxlhlzaeejvwgl4he.jpg"
    ],
    "sizes": apparelSizes,
    "colors": [
      "#7c2d12"
    ],
    "rating": 4.5,
    "reviewCount": 31,
    "description": "Rust-red crewneck sweater featuring a textured waffle-knit construction.",
    "tags": [
      "sale"
    ],
    "inStock": true
  },
  {
    "id": "p114",
    "name": "Blue & White Striped Tee",
    "category": "T-Shirts",
    "price": 349,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557174/moderno/products/rbbaa7diiramrfm5k31g.jpg"
    ],
    "sizes": apparelSizes,
    "colors": [
      "#1e3a8a",
      "#ffffff"
    ],
    "rating": 4.7,
    "reviewCount": 124,
    "description": "Classic crewneck tee featuring thin horizontal blue and white stripes.",
    "tags": [
      "bestseller"
    ],
    "inStock": true
  },
  {
    "id": "p115",
    "name": "Tahoerim Trail Blue Tee",
    "category": "T-Shirts",
    "price": 449,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557175/moderno/products/nyfqumfccjbcmxilaxep.jpg"
    ],
    "sizes": apparelSizes,
    "colors": [
      "#60a5fa"
    ],
    "rating": 4.5,
    "reviewCount": 68,
    "description": "Medium-blue graphic tee featuring a detailed 'Tahoerim Trail' map print.",
    "tags": [
      "new"
    ],
    "inStock": true
  },
  {
    "id": "p116",
    "name": "I Want To Leave UFO Black Tee",
    "category": "T-Shirts",
    "price": 399,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557176/moderno/products/unrak2eiylo7arkci06u.jpg"
    ],
    "sizes": apparelSizes,
    "colors": [
      "#000000"
    ],
    "rating": 4.8,
    "reviewCount": 119,
    "description": "Black cotton graphic tee with a retro UFO design and 'I Want To Leave' text.",
    "tags": [
      "trending"
    ],
    "inStock": true
  },
  {
    "id": "p117",
    "name": "Nomadic Paradise White Tee",
    "category": "T-Shirts",
    "price": 449,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557176/moderno/products/i7ymununod2p6bt7stc3.jpg"
    ],
    "sizes": apparelSizes,
    "colors": [
      "#ffffff"
    ],
    "rating": 4.6,
    "reviewCount": 51,
    "description": "White graphic tee featuring 'Nomadic Paradise' mountain and tent design.",
    "tags": [
      "new"
    ],
    "inStock": true
  },
  {
    "id": "p118",
    "name": "Power House V8 Mustard Tee",
    "category": "T-Shirts",
    "price": 399,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557177/moderno/products/oa82yebavdsskqmjgfey.jpg"
    ],
    "sizes": apparelSizes,
    "colors": [
      "#d97706"
    ],
    "rating": 4.4,
    "reviewCount": 27,
    "description": "Mustard yellow graphic tee featuring a V8 engine print and 'The Power House' text.",
    "tags": [
      "sale"
    ],
    "inStock": true
  },
  {
    "id": "p119",
    "name": "Chase Dreams Dark Green Tee",
    "category": "T-Shirts",
    "price": 399,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557178/moderno/products/k3iez1wqmq1mljjlzutu.jpg"
    ],
    "sizes": apparelSizes,
    "colors": [
      "#022c22"
    ],
    "rating": 4.7,
    "reviewCount": 42,
    "description": "Forest green crewneck t-shirt with a retro-styled 'Chase Dreams' print.",
    "tags": [
      "trending"
    ],
    "inStock": true
  },
  {
    "id": "p120",
    "name": "PlayStation Rugby Polo",
    "category": "T-Shirts",
    "price": 549,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557179/moderno/products/t06tvozgzh6qmhmekyfe.jpg"
    ],
    "sizes": apparelSizes,
    "colors": [
      "#000000",
      "#ffffff"
    ],
    "rating": 4.9,
    "reviewCount": 83,
    "description": "Black and white rugby polo tee featuring the classic PlayStation logo.",
    "tags": [
      "bestseller",
      "new"
    ],
    "inStock": true
  },
  {
    "id": "p121",
    "name": "World Series Chicago Varsity Jacket",
    "category": "Jackets",
    "price": 1899,
    "originalPrice": 2499,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557180/moderno/products/aqdpxwj5sgel7d7zebfr.jpg"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "#1e3a8a"
    ],
    "rating": 5,
    "reviewCount": 39,
    "description": "Navy blue varsity jacket featuring white 'Chicago World Series Championship' back embroidery.",
    "tags": [
      "new",
      "bestseller"
    ],
    "inStock": true
  },
  {
    "id": "p122",
    "name": "Brown Corduroy Sherpa Jacket",
    "category": "Jackets",
    "price": 1699,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557180/moderno/products/xmzlta51peqyfds9g0t3.jpg"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "#78350f"
    ],
    "rating": 4.8,
    "reviewCount": 71,
    "description": "Warm brown corduroy jacket featuring a cozy white sherpa fleece collar.",
    "tags": [
      "trending"
    ],
    "inStock": true
  },
  {
    "id": "p123",
    "name": "Black Sherpa Denim Jacket",
    "category": "Jackets",
    "price": 1799,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557181/moderno/products/grm5tdlceeevh1y6vfqz.jpg"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "#000000"
    ],
    "rating": 4.8,
    "reviewCount": 52,
    "description": "Rugged black denim jacket lined with warm white sherpa fleece collar.",
    "tags": [
      "new"
    ],
    "inStock": true
  },
  {
    "id": "p141",
    "name": "Black Hooded Puffer Jacket",
    "category": "Jackets",
    "price": 2499,
    "originalPrice": 3499,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557182/moderno/products/sh0wwwcwwezfyhobyodt.jpg"
    ],
    "sizes": [
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "#000000"
    ],
    "rating": 4.9,
    "reviewCount": 45,
    "description": "Heavyweight black puffer jacket featuring a warm insulated hood and clean quilted design. Engineered for freezing weather.",
    "tags": [
      "new",
      "bestseller"
    ],
    "inStock": true
  },
  {
    "id": "p142",
    "name": "White Sporty Windbreaker",
    "category": "Jackets",
    "price": 1499,
    "originalPrice": 1999,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557183/moderno/products/abijspwofsdhvoqwmget.jpg"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "#ffffff",
      "#d1d5db"
    ],
    "rating": 4.6,
    "reviewCount": 22,
    "description": "Lightweight sporty windbreaker in off-white with grey accents on cuffs and collar. Perfect for morning runs or casual layering.",
    "tags": [
      "trending"
    ],
    "inStock": true
  },
  {
    "id": "p143",
    "name": "Black Sporty Windbreaker",
    "category": "Jackets",
    "price": 1499,
    "originalPrice": 1999,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557183/moderno/products/gqxoaudgqoqzmb3nagmr.jpg"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "#000000",
      "#ffffff"
    ],
    "rating": 4.7,
    "reviewCount": 31,
    "description": "Sleek lightweight black windbreaker jacket with sporty white stripes on cuffs and collar. Clean casual style.",
    "tags": [
      "new"
    ],
    "inStock": true
  },
  {
    "id": "p144",
    "name": "Green Lightweight Puffer Jacket",
    "category": "Jackets",
    "price": 1999,
    "originalPrice": 2799,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557184/moderno/products/ku1xyleyiwhocba0xpoj.jpg"
    ],
    "sizes": [
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "#6b7280",
      "#10b981"
    ],
    "rating": 4.8,
    "reviewCount": 38,
    "description": "Quilted lightweight puffer jacket in a modern sage green color, complete with zip closure and clean stand collar.",
    "tags": [
      "trending"
    ],
    "inStock": true
  },
  {
    "id": "p145",
    "name": "Black Lightweight Puffer Jacket",
    "category": "Jackets",
    "price": 1999,
    "originalPrice": 2799,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557185/moderno/products/ffjy4d2pwy3t3bcglfyz.jpg"
    ],
    "sizes": [
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "#000000"
    ],
    "rating": 4.8,
    "reviewCount": 56,
    "description": "Classic lightweight black puffer jacket featuring clean quilted baffles and high collar for wind protection.",
    "tags": [
      "new",
      "trending"
    ],
    "inStock": true
  },
  {
    "id": "p124",
    "name": "White Marvel Slides",
    "category": "Sneakers",
    "price": 499,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557186/moderno/products/vxdazj5alyfyitaqkl43.jpg"
    ],
    "sizes": sneakerSizes,
    "colors": [
      "#ffffff"
    ],
    "rating": 4.5,
    "reviewCount": 164,
    "description": "Comfortable white slide sandals featuring the bold red Marvel logo.",
    "tags": [
      "sale"
    ],
    "inStock": true
  },
  {
    "id": "p125",
    "name": "Black Captain America Slides",
    "category": "Sneakers",
    "price": 499,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557187/moderno/products/mpsdzrbt44ywzjy2digf.jpg"
    ],
    "sizes": sneakerSizes,
    "colors": [
      "#000000"
    ],
    "rating": 4.6,
    "reviewCount": 112,
    "description": "Black slide sandals featuring a molded Captain America shield graphic.",
    "tags": [
      "trending"
    ],
    "inStock": true
  },
  {
    "id": "p126",
    "name": "Blue & White Sporty Sneakers",
    "category": "Sneakers",
    "price": 1499,
    "originalPrice": 1999,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557187/moderno/products/hgpju7njeit4lodu6n8j.jpg"
    ],
    "sizes": sneakerSizes,
    "colors": [
      "#1e3a8a",
      "#ffffff"
    ],
    "rating": 4.8,
    "reviewCount": 97,
    "description": "Retro-style blue, grey, and white sporty sneakers with a gum sole.",
    "tags": [
      "bestseller",
      "new"
    ],
    "inStock": true
  },
  {
    "id": "p127",
    "name": "Pink Dress Shirt",
    "category": "Shirts",
    "price": 899,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557188/moderno/products/a03qlzxunqzq1hboacu1.jpg"
    ],
    "sizes": apparelSizes,
    "colors": [
      "#ffffff"
    ],
    "rating": 4.7,
    "reviewCount": 51,
    "description": "Premium long-sleeve light pink button-down dress shirt in crisp cotton.",
    "tags": [
      "new"
    ],
    "inStock": true
  },
  {
    "id": "p128",
    "name": "Blue Plaid Flannel Shirt",
    "category": "Shirts",
    "price": 999,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557189/moderno/products/ezu1czx6aflno9moyh3d.jpg"
    ],
    "sizes": apparelSizes,
    "colors": [
      "#1e3a8a"
    ],
    "rating": 4.6,
    "reviewCount": 88,
    "description": "Classic blue, red, and white check flannel shirt in a soft, warm fabric.",
    "tags": [
      "bestseller"
    ],
    "inStock": true
  },
  {
    "id": "p129",
    "name": "Blue & White Plaid Flannel Shirt",
    "category": "Shirts",
    "price": 999,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557190/moderno/products/xezmlvd97hzvmu0rf62z.jpg"
    ],
    "sizes": apparelSizes,
    "colors": [
      "#1e3a8a",
      "#ffffff"
    ],
    "rating": 4.5,
    "reviewCount": 42,
    "description": "Relaxed-fit blue and white plaid flannel button-down shirt.",
    "tags": [
      "new"
    ],
    "inStock": true
  },
  {
    "id": "p130",
    "name": "Green & Navy Check Shirt",
    "category": "Shirts",
    "price": 1099,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557191/moderno/products/szkyctsepr6huolfcvjb.jpg"
    ],
    "sizes": apparelSizes,
    "colors": [
      "#022c22",
      "#1e3a8a"
    ],
    "rating": 4.7,
    "reviewCount": 63,
    "description": "Smart-casual green and navy check button-down shirt.",
    "tags": [
      "trending"
    ],
    "inStock": true
  },
  {
    "id": "p131",
    "name": "Beige & White Plaid Shirt",
    "category": "Shirts",
    "price": 999,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557191/moderno/products/b8hp5td4sohx9ajtunlp.jpg"
    ],
    "sizes": apparelSizes,
    "colors": [
      "#d1d5db"
    ],
    "rating": 4.6,
    "reviewCount": 31,
    "description": "Neutral beige and white plaid button-down shirt, perfect for layering.",
    "tags": [
      "sale"
    ],
    "inStock": true
  },
  {
    "id": "p132",
    "name": "Red & White Plaid Shirt",
    "category": "Shirts",
    "price": 999,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557192/moderno/products/xlhydecx8fvm6ojhke5f.jpg"
    ],
    "sizes": apparelSizes,
    "colors": [
      "#ef4444"
    ],
    "rating": 4.8,
    "reviewCount": 76,
    "description": "Classic red and white plaid flannel shirt with buttoned cuffs.",
    "tags": [
      "trending"
    ],
    "inStock": true
  },
  {
    "id": "p133",
    "name": "Green & White Plaid Shirt",
    "category": "Shirts",
    "price": 999,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557193/moderno/products/fnd8iumqykjs8knettwx.jpg"
    ],
    "sizes": apparelSizes,
    "colors": [
      "#166534"
    ],
    "rating": 4.5,
    "reviewCount": 38,
    "description": "Soft green and white check plaid flannel shirt.",
    "tags": [
      "new"
    ],
    "inStock": true
  },
  {
    "id": "p134",
    "name": "Blue Cuffed Straight Jeans",
    "category": "Jeans",
    "price": 1299,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557194/moderno/products/t5ybeasevfga4skgxihi.jpg"
    ],
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36"
    ],
    "colors": [
      "#3b82f6"
    ],
    "rating": 4.8,
    "reviewCount": 112,
    "description": "Classic straight-leg blue denim jeans with clean cuffed hems.",
    "tags": [
      "bestseller",
      "new"
    ],
    "inStock": true
  },
  {
    "id": "p135",
    "name": "Black Chino Pants",
    "category": "Jeans",
    "price": 1199,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557194/moderno/products/idkhbouiiymgjlouq8l7.jpg"
    ],
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36"
    ],
    "colors": [
      "#000000"
    ],
    "rating": 4.7,
    "reviewCount": 89,
    "description": "Versatile flat-front black chino pants in a durable cotton blend.",
    "tags": [
      "trending"
    ],
    "inStock": true
  },
  {
    "id": "p9",
    "name": "Relaxed Fit Chinos",
    "category": "Jeans",
    "price": 899,
    "originalPrice": 1199,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557195/moderno/products/go3toitobuv8uxkvuv15.jpg"
    ],
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36"
    ],
    "colors": [
      "#d97706",
      "#374151"
    ],
    "rating": 4.7,
    "reviewCount": 154,
    "description": "Comfortable wide-leg khaki chinos for an effortless, clean look.",
    "tags": [
      "sale"
    ],
    "inStock": true
  },
  {
    "id": "p136",
    "name": "Light Grey Slim Fit Jeans",
    "category": "Jeans",
    "price": 1299,
    "originalPrice": 1699,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557196/moderno/products/dl5ar7w88s1hwvrnjlvx.jpg"
    ],
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36"
    ],
    "colors": [
      "#d1d5db",
      "#9ca3af"
    ],
    "rating": 4.7,
    "reviewCount": 54,
    "description": "Modern slim-fit jeans in a versatile light grey wash, crafted from premium stretch denim for ultimate comfort.",
    "tags": [
      "new",
      "trending"
    ],
    "inStock": true
  },
  {
    "id": "p137",
    "name": "White Slim Fit Jeans",
    "category": "Jeans",
    "price": 1399,
    "originalPrice": 1899,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557197/moderno/products/bxkxoyrozxr5ekiwvzdn.jpg"
    ],
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36"
    ],
    "colors": [
      "#ffffff",
      "#e5e7eb"
    ],
    "rating": 4.6,
    "reviewCount": 42,
    "description": "Elegant slim-fit white denim jeans. Perfect for pairing with dark shirts to make a clean, modern statement.",
    "tags": [
      "new"
    ],
    "inStock": true
  },
  {
    "id": "p138",
    "name": "Beige Linen Drawstring Trousers",
    "category": "Jeans",
    "price": 1099,
    "originalPrice": 1499,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557198/moderno/products/bkmfmmvsqzsbjvleh9fj.jpg"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "#f5f5dc",
      "#d2b48c"
    ],
    "rating": 4.5,
    "reviewCount": 33,
    "description": "Breathable beige linen trousers with an adjustable drawstring waist. Perfect for casual, relaxed summer days.",
    "tags": [
      "trending"
    ],
    "inStock": true
  },
  {
    "id": "p139",
    "name": "Beige Straight Fit Chinos",
    "category": "Jeans",
    "price": 1199,
    "originalPrice": 1599,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557198/moderno/products/aklnvh1uwyfc2yk3ykpo.jpg"
    ],
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36"
    ],
    "colors": [
      "#f5f5dc",
      "#e6ccb2"
    ],
    "rating": 4.8,
    "reviewCount": 71,
    "description": "Classic straight-fit chinos in a versatile beige hue, offering comfort and style for both smart and casual wear.",
    "tags": [
      "trending"
    ],
    "inStock": true
  },
  {
    "id": "p140",
    "name": "Loose Fit Dark Grey Jeans",
    "category": "Jeans",
    "price": 1499,
    "originalPrice": 1999,
    "images": [
      "https://res.cloudinary.com/dzvr0gc3a/image/upload/v1782557199/moderno/products/qpw0q4abrv4is6i3rvip.jpg"
    ],
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "colors": [
      "#4b5563",
      "#374151"
    ],
    "rating": 4.9,
    "reviewCount": 65,
    "description": "Vintage-style loose fit jeans in a washed dark grey tone, ideal for a relaxed streetwear-inspired look.",
    "tags": [
      "new",
      "trending"
    ],
    "inStock": true
  },
  {
    "id": "p146",
    "name": "Retro Trail Sneakers",
    "category": "Sneakers",
    "price": 1899,
    "originalPrice": 2499,
    "images": [
      "/images/retro-trail-sneakers.jpg"
    ],
    "sizes": sneakerSizes,
    "colors": [
      "#475569",
      "#f8fafc",
      "#78350f"
    ],
    "rating": 4.8,
    "reviewCount": 42,
    "description": "Durable retro-style trail sneakers featuring a rugged gum sole and multi-textured overlay paneling. Engineered for outdoor style and everyday comfort.",
    "tags": [
      "new",
      "trending"
    ],
    "inStock": true
  },
  {
    "id": "p147",
    "name": "White & Blue Sporty Sneakers",
    "category": "Sneakers",
    "price": 1599,
    "originalPrice": 2199,
    "images": [
      "/images/white-blue-sporty-sneakers.png"
    ],
    "sizes": sneakerSizes,
    "colors": [
      "#ffffff",
      "#1d4ed8"
    ],
    "rating": 4.7,
    "reviewCount": 29,
    "description": "Sleek and clean athletic sneakers in a white breathable mesh upper with vibrant blue support accents and responsive foam midsole.",
    "tags": [
      "new"
    ],
    "inStock": true
  },
  {
    "id": "p148",
    "name": "Classic Black Sneakers",
    "category": "Sneakers",
    "price": 1399,
    "originalPrice": 1999,
    "images": [
      "/images/classic-black-sneakers.png"
    ],
    "sizes": sneakerSizes,
    "colors": [
      "#000000"
    ],
    "rating": 4.6,
    "reviewCount": 18,
    "description": "Minimalist all-black low-profile sneakers crafted from fine synthetic leather for a classic, sleek appearance.",
    "tags": [
      "trending"
    ],
    "inStock": true
  },
  {
    "id": "p149",
    "name": "Olive Green High-Tops",
    "category": "Sneakers",
    "price": 1999,
    "originalPrice": 2799,
    "images": [
      "/images/olive-green-high-tops.png"
    ],
    "sizes": sneakerSizes,
    "colors": [
      "#3f6212",
      "#ffffff"
    ],
    "rating": 4.9,
    "reviewCount": 35,
    "description": "Robust high-top sneakers in olive green suede-textured fabric, complete with high ankle support and contrasted white rubber soles.",
    "tags": [
      "new",
      "bestseller"
    ],
    "inStock": true
  }
];
