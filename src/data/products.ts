import { Product, Season, ProductCategory, Size } from '@/types';

// Helper function to generate unique IDs
const generateId = () => Math.random().toString(36).substring(2, 15);

// Function to get reliable product images
const getProductImage = (category: string, index: number) => {
  const categories = {
    clothing: [
      "https://images.pexels.com/photos/19090/pexels-photo.jpg",
      "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg",
      "https://images.pexels.com/photos/1884584/pexels-photo-1884584.jpeg",
      "https://images.pexels.com/photos/1884581/pexels-photo-1884581.jpeg",
      // Add more reliable image URLs here
    ],
    accessories: [
      "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg",
      "https://images.pexels.com/photos/1413420/pexels-photo-1413420.jpeg",
      "https://images.pexels.com/photos/1878821/pexels-photo-1878821.jpeg",
      // Add more reliable image URLs here
    ]
  };

  const images = categories[category as keyof typeof categories] || categories.clothing;
  return images[index % images.length];
};

// Function to create products for a specific season
const createSeasonalProducts = (season: Season, count: number): Product[] => {
  const products: Product[] = [];
  
  const categoryOptions: Record<Season, string[]> = {
    spring: ['tshirts', 'shirts', 'pants', 'dresses', 'jackets', 'accessories'],
    summer: ['tshirts', 'shorts', 'dresses', 'swimwear', 'accessories'],
    fall: ['shirts', 'pants', 'jeans', 'sweaters', 'jackets', 'hoodies'],
    winter: ['sweaters', 'hoodies', 'jackets', 'pants', 'jeans', 'accessories']
  };
  
  const colorOptions: Record<Season, { name: string; hex: string }[]> = {
    spring: [
      { name: 'Pastel Pink', hex: '#FFD1DC' },
      { name: 'Mint Green', hex: '#98FB98' },
      { name: 'Sky Blue', hex: '#87CEEB' },
      { name: 'Lavender', hex: '#E6E6FA' },
      { name: 'Peach', hex: '#FFE5B4' }
    ],
    summer: [
      { name: 'Coral', hex: '#FF7F50' },
      { name: 'Turquoise', hex: '#40E0D0' },
      { name: 'Sunshine Yellow', hex: '#FFFF66' },
      { name: 'Azure', hex: '#007FFF' },
      { name: 'Lime Green', hex: '#32CD32' }
    ],
    fall: [
      { name: 'Burnt Orange', hex: '#CC5500' },
      { name: 'Olive Green', hex: '#808000' },
      { name: 'Burgundy', hex: '#800020' },
      { name: 'Mustard', hex: '#FFDB58' },
      { name: 'Navy Blue', hex: '#000080' }
    ],
    winter: [
      { name: 'Forest Green', hex: '#228B22' },
      { name: 'Crimson', hex: '#DC143C' },
      { name: 'Royal Blue', hex: '#4169E1' },
      { name: 'Plum', hex: '#8E4585' },
      { name: 'Charcoal', hex: '#36454F' }
    ]
  };
  
  // Names by category and season
  const namesByCategory: Record<string, string[]> = {
    tshirts: [
      'Classic Cotton Tee', 'Graphic Print T-Shirt', 'Vintage Wash Tee',
      'Slim Fit T-Shirt', 'V-Neck Tee', 'Organic Cotton T-Shirt'
    ],
    shirts: [
      'Button-Down Oxford', 'Relaxed Fit Shirt', 'Plaid Flannel Shirt',
      'Chambray Shirt', 'Linen Blend Shirt', 'Poplin Dress Shirt'
    ],
    pants: [
      'Slim Chinos', 'Relaxed Fit Trousers', 'Corduroy Pants',
      'Stretch Twill Pants', 'Cargo Pants', 'Linen Blend Pants'
    ],
    jeans: [
      'Straight Leg Jeans', 'Slim Fit Denim', 'Relaxed Jeans',
      'Vintage Wash Denim', 'High-Rise Jeans', 'Distressed Denim'
    ],
    shorts: [
      'Stretch Chino Shorts', 'Drawstring Shorts', 'Denim Shorts',
      'Linen Blend Shorts', 'Athletic Shorts', 'Cargo Shorts'
    ],
    dresses: [
      'Floral Maxi Dress', 'Wrap Dress', 'Shirt Dress',
      'A-Line Sundress', 'Midi Dress', 'Slip Dress'
    ],
    jackets: [
      'Denim Jacket', 'Lightweight Puffer', 'Utility Jacket',
      'Rain Jacket', 'Bomber Jacket', 'Quilted Jacket'
    ],
    sweaters: [
      'Crewneck Sweater', 'Cashmere Blend Pullover', 'Cable Knit Sweater',
      'Cardigan', 'Turtleneck Sweater', 'Wool Blend Sweater'
    ],
    hoodies: [
      'Zip-Up Hoodie', 'Pullover Sweatshirt', 'French Terry Hoodie',
      'Graphic Print Hoodie', 'Fleece-Lined Hoodie', 'Oversized Hoodie'
    ],
    activewear: [
      'Performance Leggings', 'Training Shorts', 'Athletic Tee',
      'Track Jacket', 'Running Shorts', 'Compression Top'
    ],
    swimwear: [
      'One-Piece Swimsuit', 'Swim Trunks', 'Bikini Set',
      'Board Shorts', 'Rash Guard', 'Swim Briefs'
    ],
    accessories: [
      'Knit Beanie', 'Patterned Scarf', 'Leather Belt',
      'Canvas Cap', 'Sunglasses', 'Woven Hat'
    ]
  };
  
  // Price ranges by category
  const priceRanges: Record<string, [number, number]> = {
    tshirts: [19.99, 34.99],
    shirts: [39.99, 69.99],
    pants: [49.99, 79.99],
    jeans: [59.99, 89.99],
    shorts: [34.99, 54.99],
    dresses: [59.99, 99.99],
    jackets: [79.99, 149.99],
    sweaters: [59.99, 99.99],
    hoodies: [49.99, 79.99],
    activewear: [39.99, 69.99],
    swimwear: [29.99, 59.99],
    accessories: [19.99, 39.99]
  };
  
  // Description templates by season
  const descTemplates: Record<Season, string[]> = {
    spring: [
      "Perfect for those fresh spring days. Lightweight and comfortable.",
      "Embrace the new season with this versatile piece. Made with breathable fabric.",
      "A spring essential. Designed for comfort as the weather warms up."
    ],
    summer: [
      "Beat the heat in style. Made with lightweight, breathable fabric.",
      "Summer-ready design. Perfect for hot days and warm evenings.",
      "Crafted for comfort in the warmest months. Vibrant and stylish."
    ],
    fall: [
      "Transition into fall with this versatile piece. Perfect for layering.",
      "Warm and comfortable for cooler days. Rich seasonal colors.",
      "Embrace autumn with this seasonal favorite. Durable and stylish."
    ],
    winter: [
      "Stay warm and stylish through the cold months. Insulated for maximum comfort.",
      "Winter-ready design. Provides warmth without sacrificing style.",
      "Perfect for the coldest days. Premium materials for exceptional warmth."
    ]
  };
  
  // Create the specified number of products
  for (let i = 0; i < count; i++) {
    // Select a random category for this season
    const category = categoryOptions[season][Math.floor(Math.random() * categoryOptions[season].length)];
    
    // Get names for this category
    const names = namesByCategory[category] || namesByCategory.accessories;
    const name = names[Math.floor(Math.random() * names.length)];
    
    // Add seasonal prefix or suffix to make products more unique
    const seasonalAdjectives: Record<Season, string[]> = {
      spring: ['Blossom', 'Fresh', 'Petal', 'Breeze', 'Bloom'],
      summer: ['Sun', 'Beach', 'Tropical', 'Coast', 'Wave'],
      fall: ['Harvest', 'Amber', 'Maple', 'Rustic', 'Spice'],
      winter: ['Frost', 'Alpine', 'Snowy', 'Cozy', 'Nordic']
    };
    
    const adjective = seasonalAdjectives[season][Math.floor(Math.random() * seasonalAdjectives[season].length)];
    const seasonalName = Math.random() > 0.5 ? `${adjective} ${name}` : `${name} - ${adjective}`;
    
    // Generate a price in the appropriate range
    const [min, max] = priceRanges[category] || [29.99, 59.99];
    const price = +(min + Math.random() * (max - min)).toFixed(2);
    
    // Randomly set original price for sale items (30% chance)
    const originalPrice = Math.random() < 0.3 ? +(price * (1 + Math.random() * 0.4 + 0.1)).toFixed(2) : undefined;
    
    // Select 2-3 colors for this product
    const productColors = [...colorOptions[season]];
    const shuffledColors = productColors.sort(() => 0.5 - Math.random());
    const selectedColors = shuffledColors.slice(0, 2 + Math.floor(Math.random() * 2));
    
    // Set available sizes (occasionally missing certain sizes)
    const allSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
    const productSizes = allSizes.filter(() => Math.random() > 0.2);
    if (productSizes.length === 0) productSizes.push('M', 'L'); // Ensure at least some sizes are available
    
    // Select description
    const descTemplate = descTemplates[season][Math.floor(Math.random() * descTemplates[season].length)];
    const extraDetails = [
      "Machine washable.",
      "Made with sustainable materials.",
      "Limited edition design.",
      "Exclusive to Harry Store."
    ];
    const description = `${descTemplate} ${extraDetails[Math.floor(Math.random() * extraDetails.length)]}`;
    
    // Generate product images using the new getProductImage function
    const imageCount = 3 + Math.floor(Math.random() * 3); // 3-5 images
    const categoryForImage = category === 'accessories' ? 'accessories' : 'clothing';
    
    const images = Array(imageCount).fill(0).map((_, index) => 
      getProductImage(categoryForImage, index)
    );
    
    // Determine if this is a featured, new, or regular product
    const featured = Math.random() < 0.15;
    const isNew = Math.random() < 0.2;
    
    // Add random rating
    const rating = +(3.5 + Math.random() * 1.5).toFixed(1);
    const reviewCount = Math.floor(Math.random() * 150) + 5;
    
    // Create the product
    products.push({
      id: generateId(),
      name: seasonalName,
      description,
      price,
      originalPrice,
      seasons: [season],
      category: category as ProductCategory,
      sizes: productSizes as Size[],
      colors: selectedColors,
      images,
      featured,
      new: isNew,
      rating,
      reviewCount
    });
  }
  
  return products;
};

// Create 20 products for each season
export const springProducts = createSeasonalProducts('spring', 20);
export const summerProducts = createSeasonalProducts('summer', 20);
export const fallProducts = createSeasonalProducts('fall', 20);
export const winterProducts = createSeasonalProducts('winter', 20);

// Combine all products
export const allProducts: Product[] = [
  ...springProducts,
  ...summerProducts,
  ...fallProducts,
  ...winterProducts
];

// Function to get products by season
export const getProductsBySeason = (season: Season): Product[] => {
  return allProducts.filter(product => product.seasons.includes(season));
};

// Function to get products by category
export const getProductsByCategory = (category: string): Product[] => {
  return allProducts.filter(product => product.category === category);
};

// Get featured products
export const getFeaturedProducts = (): Product[] => {
  return allProducts.filter(product => product.featured);
};

// Get new arrivals
export const getNewArrivals = (): Product[] => {
  return allProducts.filter(product => product.new);
};

// Get product by ID
export const getProductById = (id: string): Product | undefined => {
  return allProducts.find(product => product.id === id);
};