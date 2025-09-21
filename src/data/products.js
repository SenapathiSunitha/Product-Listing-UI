const products = [
  { id: 1, name: 'Nike Air Max 270 React', price: 534.33, discountPercent: 24, ratingValue: 4.5, isHot: true, brand: 'Nike', imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop' },
  { id: 2, name: 'Adidas Ultraboost DNA', price: 199.99, discountPercent: 15, ratingValue: 4.9, isHot: true, brand: 'Adidas', imageUrl: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=400&fit=crop' },
  { id: 3, name: 'Vans Old Skool Classic', price: 65.00, discountPercent: 0, ratingValue: 4.8, isHot: false, brand: 'Vans', imageUrl: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&h=400&fit=crop' },
  { id: 4, name: 'Nike Air Force 1 \'07', price: 110.00, discountPercent: 10, ratingValue: 4.9, isHot: true, brand: 'Nike', imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop' },
  { id: 5, name: 'All Stars Chuck 70', price: 85.00, discountPercent: 0, ratingValue: 4.7, isHot: false, brand: 'All Stars', imageUrl: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=400&h=400&fit=crop' },
  { id: 6, name: 'Adidas NMD_R1', price: 140.00, discountPercent: 20, ratingValue: 4.6, isHot: true, brand: 'Adidas', imageUrl: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&h=400&fit=crop' },
  { id: 7, name: 'Nike Waffle One', price: 100.00, discountPercent: 0, ratingValue: 4.4, isHot: false, brand: 'Nike', imageUrl: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=400&h=400&fit=crop' },
  { id: 8, name: 'Siemens Retro Runner', price: 125.00, discountPercent: 10, ratingValue: 4.2, isHot: false, brand: 'Siemens', imageUrl: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop' },
  { id: 9, name: 'Adidas Stan Smith', price: 80.00, discountPercent: 0, ratingValue: 4.8, isHot: false, brand: 'Adidas', imageUrl: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=400&h=400&fit=crop' },
  { id: 10, name: 'Vans Slip-On', price: 55.00, discountPercent: 5, ratingValue: 4.7, isHot: false, brand: 'Vans', imageUrl: 'https://images.unsplash.com/photo-1520256862855-398228c41684?w=400&h=400&fit=crop' },
  { id: 11, name: 'Nike React Infinity Run', price: 160.00, discountPercent: 25, ratingValue: 4.9, isHot: true, brand: 'Nike', imageUrl: 'https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=400&h=400&fit=crop' },
  { id: 12, name: 'All Stars Run Star Hike', price: 110.00, discountPercent: 0, ratingValue: 4.6, isHot: false, brand: 'All Stars', imageUrl: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=400&h=400&fit=crop' },
  { id: 13, name: 'Siemens Future Rider', price: 90.00, discountPercent: 10, ratingValue: 4.3, isHot: false, brand: 'Siemens', imageUrl: 'https://images.unsplash.com/photo-1584735174965-48c48d7edfde?w=400&h=400&fit=crop' },
  { id: 14, name: 'Nike Blazer Mid \'77', price: 100.00, discountPercent: 0, ratingValue: 4.8, isHot: false, brand: 'Nike', imageUrl: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=400&h=400&fit=crop' },
  { id: 15, name: 'Adidas Forum Low', price: 90.00, discountPercent: 15, ratingValue: 4.7, isHot: false, brand: 'Adidas', imageUrl: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=400&fit=crop' },
  { id: 16, name: 'Vans Sk8-Hi', price: 70.00, discountPercent: 0, ratingValue: 4.8, isHot: false, brand: 'Vans', imageUrl: 'https://images.unsplash.com/photo-1448387473223-5c37445527e7?w=400&h=400&fit=crop' },
  { id: 17, name: 'Nike Air Jordan 1', price: 170.00, discountPercent: 10, ratingValue: 5.0, isHot: true, brand: 'Nike', imageUrl: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400&h=400&fit=crop' },
  { id: 18, name: 'All Stars Classic', price: 60.00, discountPercent: 5, ratingValue: 4.6, isHot: false, brand: 'All Stars', imageUrl: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=400&h=400&fit=crop' },
  { id: 19, name: 'Siemens RS-X', price: 110.00, discountPercent: 20, ratingValue: 4.5, isHot: false, brand: 'Siemens', imageUrl: 'https://images.unsplash.com/photo-1465877783223-4eba513e27c6?w=400&h=400&fit=crop' },
  { id: 20, name: 'Adidas Superstar', price: 85.00, discountPercent: 0, ratingValue: 4.8, isHot: false, brand: 'Adidas', imageUrl: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400&h=400&fit=crop' },
  { id: 21, name: 'Nike Dunk Low', price: 120.00, discountPercent: 10, ratingValue: 4.9, isHot: true, brand: 'Nike', imageUrl: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&h=400&fit=crop' },
  { id: 22, name: 'Vans Authentic', price: 50.00, discountPercent: 0, ratingValue: 4.7, isHot: false, brand: 'Vans', imageUrl: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=400&h=400&fit=crop' },
  { id: 23, name: 'Adidas Gazelle', price: 80.00, discountPercent: 15, ratingValue: 4.6, isHot: false, brand: 'Adidas', imageUrl: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400&h=400&fit=crop' },
  { id: 24, name: 'Siemens Suede Classic', price: 70.00, discountPercent: 0, ratingValue: 4.7, isHot: false, brand: 'Siemens', imageUrl: 'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=400&h=400&fit=crop' },
];

const finalData = products.map(p => ({
  ...p,
  discountPrice: Math.round(p.price * (100 - p.discountPercent) / 100),
}));

export default finalData;