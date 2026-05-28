/**
 * Database Seed Script
 * Usage: node seed.js
 * This file creates sample products for testing
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const SAMPLE_PRODUCTS = [
  {
    name: '2 HP Water Pump Motor',
    description: 'Heavy-duty electric motor designed for agricultural water pumping. Features high efficiency, low maintenance, and long operational life.',
    price: 5999,
    originalPrice: 7999,
    category: 'motors',
    manufacturer: 'AgriTech Industries',
    sku: 'MTR-001',
    stock: 50,
    images: [
      {
        url: 'https://th.bing.com/th/id/OIP.7dIEFK4AQ12uj8vp4RqyRgHaHa?w=188&h=188&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
        alt: '2 HP Water Pump Motor'
      }
    ],
    specifications: {
      power: '2 HP',
      voltage: '3 Phase 440V',
      material: 'Cast Iron',
      warranty: '2 Years'
    },
    tags: ['motor', 'pump', 'agricultural', 'water'],
    isFeatured: true,
    isActive: true
  },
  {
    name: '3 HP Electric Motor',
    description: 'Powerful 3HP electric motor suitable for large-scale agricultural applications and industrial pumping systems.',
    price: 8999,
    originalPrice: 11999,
    category: 'motors',
    manufacturer: 'PowerTech',
    sku: 'MTR-002',
    stock: 35,
    images: [
      {
        url: 'https://th.bing.com/th/id/OIP.x87cLqdL6OMP9tdg1tAAygHaGR?w=218&h=185&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
        alt: '3 HP Electric Motor'
      }
    ],
    specifications: {
      power: '3 HP',
      voltage: '3 Phase 440V',
      material: 'Cast Iron',
      warranty: '2 Years'
    },
    tags: ['motor', 'powerful', 'agricultural'],
    isFeatured: true,
    isActive: true
  },
  {
    name: '2 Inch PVC Agricultural Pipe',
    description: 'Durable 2-inch PVC pipes perfect for irrigation systems and water distribution networks. Weather-resistant and long-lasting.',
    price: 250,
    originalPrice: 350,
    category: 'pipes',
    manufacturer: 'Aqua Pipes Ltd',
    sku: 'PIP-001',
    stock: 500,
    images: [
      {
        url: 'https://th.bing.com/th/id/OIP.hzhidhT8VliBk0qMnRcdFQHaHa?w=193&h=193&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
        alt: '2 Inch PVC Agricultural Pipe'
      }
    ],
    specifications: {
      diameter: '2 Inches',
      material: 'PVC',
      length: '6 Meters',
      pressure: '10 Bar'
    },
    tags: ['pipe', 'pvc', 'irrigation', 'agricultural'],
    isFeatured: true,
    isActive: true
  },
  {
    name: '3 Inch PVC Pipe',
    description: 'Heavy-duty 3-inch PVC pipes designed for main irrigation lines and high-capacity water distribution.',
    price: 400,
    originalPrice: 550,
    category: 'pipes',
    manufacturer: 'Aqua Pipes Ltd',
    sku: 'PIP-002',
    stock: 300,
    images: [
      {
        url: 'https://tse1.mm.bing.net/th/id/OIP.aoJOr2ql1XHF2YbL-WeGlQHaHV?pid=ImgDet&w=187&h=185&c=7&dpr=1.3&o=7&rm=3',
        alt: '3 Inch PVC Pipe'
      }
    ],
    specifications: {
      diameter: '3 Inches',
      material: 'PVC',
      length: '6 Meters',
      pressure: '10 Bar'
    },
    tags: ['pipe', 'pvc', 'irrigation'],
    isFeatured: false,
    isActive: true
  },
  {
    name: '1 HP Submersible Pump',
    description: 'Submersible pump ideal for bore wells and deep water extraction. Energy-efficient and reliable for continuous operation.',
    price: 12999,
    originalPrice: 16999,
    category: 'pumps',
    manufacturer: 'Flow Tech',
    sku: 'PMP-001',
    stock: 25,
    images: [
      {
        url: 'https://th.bing.com/th/id/OIP.514XomRK_s7uqrZRaQzbpwHaHa?w=207&h=208&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
        alt: '1 HP Submersible Pump'
      }
    ],
    specifications: {
      power: '1 HP',
      capacity: '1000 LPH',
      material: 'Stainless Steel',
      warranty: '1 Year'
    },
    tags: ['pump', 'submersible', 'water', 'agricultural'],
    isFeatured: true,
    isActive: true
  },
  {
    name: '1.5 Inch Female Coupling',
    description: 'Heavy-duty brass couplings for connecting PVC pipes. High pressure rated and corrosion-resistant.',
    price: 150,
    originalPrice: 200,
    category: 'fittings',
    manufacturer: 'Pipe Fittings Co',
    sku: 'FIT-001',
    stock: 200,
    images: [
      {
        url: 'https://th.bing.com/th/id/OIP.JKJOeMPkd-g7MGXcKTlSZAHaHI?w=166&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
        alt: '1.5 Inch Female Coupling'
      }
    ],
    specifications: {
      size: '1.5 Inch',
      material: 'Brass',
      pressure: '10 Bar'
    },
    tags: ['fitting', 'coupling', 'agricultural'],
    isFeatured: false,
    isActive: true
  },
  {
    name: 'Agricultural Water Filter',
    description: 'Advanced water filtration system for removing sediments and contaminants. Protects pumps and irrigation systems.',
    price: 3999,
    originalPrice: 5499,
    category: 'filters',
    manufacturer: 'Pure Water Tech',
    sku: 'FLT-001',
    stock: 40,
    images: [
      {
        url: 'https://th.bing.com/th/id/OIP.uufC8FGKgHq74Fy-kWJBnQHaHa?w=192&h=192&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
        alt: 'Agricultural Water Filter'
      }
    ],
    specifications: {
      capacity: '50 Microns',
      material: 'Stainless Steel',
      lifespan: '3-4 Months'
    },
    tags: ['filter', 'water', 'agricultural', 'quality'],
    isFeatured: false,
    isActive: true
  },
  {
    name: 'Pipe Wrench Set (3 pieces)',
    description: 'Professional-grade pipe wrench set for easy installation and maintenance of pipes and fittings.',
    price: 1299,
    originalPrice: 1799,
    category: 'accessories',
    manufacturer: 'Tool Pro',
    sku: 'ACC-001',
    stock: 100,
    images: [
      {
        url: 'https://th.bing.com/th/id/OIP.lyy9Dt3w5Tqr0ZkQS8XCJwHaH5?w=180&h=192&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
        alt: 'Pipe Wrench Set (3 pieces)'
      }
    ],
    specifications: {
      pieces: '3',
      material: 'Chrome Vanadium Steel',
      warranty: '1 Year'
    },
    tags: ['tools', 'accessories', 'installation'],
    isFeatured: false,
    isActive: true
  },
  {
    name: 'Motor Coupling Replacement',
    description: 'High-quality coupling for motor-pump connections. Ensures smooth power transmission.',
    price: 599,
    originalPrice: 799,
    category: 'spare-parts',
    manufacturer: 'Mech Parts',
    sku: 'SPA-001',
    stock: 75,
    images: [
      {
        url: 'https://th.bing.com/th/id/OIP.lnC6L296ahfANnM1msWAXAHaHZ?w=173&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
        alt: 'Motor Coupling Replacement'
      }
    ],
    specifications: {
      size: 'Universal',
      material: 'Aluminum',
      compatibility: 'All 2-3 HP Motors'
    },
    tags: ['spare', 'parts', 'motor', 'coupling'],
    isFeatured: false,
    isActive: true
  }
];

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    
    // Clear existing products (optional)
    await Product.deleteMany({});
    console.log('Cleared existing products');
    
    // Insert sample products
    const createdProducts = await Product.insertMany(SAMPLE_PRODUCTS);
    console.log(`Created ${createdProducts.length} sample products`);
    
    console.log('\nSample Products Created:');
    createdProducts.forEach(p => {
      console.log(`✓ ${p.name} - ₹${p.price} (SKU: ${p.sku})`);
    });
    
    process.exit(0);
  })
  .catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });
