import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Starting seed...")

  // Create admin user
  const hashedPassword = await bcrypt.hash("admin123", 10)
  const admin = await prisma.user.upsert({
    where: { email: "admin@viraasat.com" },
    update: {},
    create: {
      email: "admin@viraasat.com",
      password: hashedPassword,
      name: "Admin User",
      role: "ADMIN",
    },
  })
  console.log("✅ Created admin user:", admin.email)

  // Create categories
  const category1 = await prisma.category.upsert({
    where: { slug: "traditional-jalebis" },
    update: {},
    create: {
      name: "Traditional Jalebis",
      slug: "traditional-jalebis",
      description: "Classic jalebis made with traditional recipes",
      order: 1,
      isActive: true,
    },
  })

  const category2 = await prisma.category.upsert({
    where: { slug: "specialty-sweets" },
    update: {},
    create: {
      name: "Specialty Sweets",
      slug: "specialty-sweets",
      description: "Premium sweets and delicacies",
      order: 2,
      isActive: true,
    },
  })

  const category3 = await prisma.category.upsert({
    where: { slug: "festival-special" },
    update: {},
    create: {
      name: "Festival Special",
      slug: "festival-special",
      description: "Special sweets for festivals and occasions",
      order: 3,
      isActive: true,
    },
  })

  console.log("✅ Created categories")

  // Create products
  const products = [
    {
      name: "Classic Jalebi",
      description: "Traditional crispy jalebis soaked in sugar syrup",
      price: 200,
      categoryId: category1.id,
      isAvailable: true,
      isFeatured: true,
      order: 1,
    },
    {
      name: "Kesar Jalebi",
      description: "Premium jalebis infused with saffron",
      price: 300,
      categoryId: category1.id,
      isAvailable: true,
      isFeatured: true,
      order: 2,
    },
    {
      name: "Gulab Jamun",
      description: "Soft, spongy gulab jamuns in rose-flavored syrup",
      price: 250,
      categoryId: category2.id,
      isAvailable: true,
      isFeatured: false,
      order: 1,
    },
    {
      name: "Rasgulla",
      description: "Fresh, soft rasgullas in light syrup",
      price: 220,
      categoryId: category2.id,
      isAvailable: true,
      isFeatured: false,
      order: 2,
    },
    {
      name: "Diwali Special Box",
      description: "Assorted sweets perfect for Diwali celebrations",
      price: 500,
      categoryId: category3.id,
      isAvailable: true,
      isFeatured: true,
      order: 1,
    },
    {
      name: "Holi Special Mix",
      description: "Colorful assortment of sweets for Holi",
      price: 450,
      categoryId: category3.id,
      isAvailable: true,
      isFeatured: false,
      order: 2,
    },
  ]

  for (const product of products) {
    await prisma.product.create({
      data: product,
    })
  }
  console.log("✅ Created products")

  // Create testimonials
  const testimonials = [
    {
      customerName: "Rajesh Kumar",
      rating: 5,
      comment: "The best jalebis in town! Authentic taste and perfect texture. Highly recommended!",
      isApproved: true,
      isFeatured: true,
    },
    {
      customerName: "Priya Sharma",
      rating: 5,
      comment: "Absolutely delicious! Reminds me of my grandmother's cooking. Will definitely order again.",
      isApproved: true,
      isFeatured: true,
    },
    {
      customerName: "Amit Patel",
      rating: 4,
      comment: "Great quality sweets. The Kesar Jalebi is my favorite. Service is also very good.",
      isApproved: true,
      isFeatured: false,
    },
    {
      customerName: "Sneha Reddy",
      rating: 5,
      comment: "Ordered for Diwali and everyone loved it! Fresh, authentic, and reasonably priced.",
      isApproved: true,
      isFeatured: true,
    },
  ]

  for (const testimonial of testimonials) {
    await prisma.testimonial.create({
      data: testimonial,
    })
  }
  console.log("✅ Created testimonials")

  // Create gallery images (placeholder URLs - replace with actual images)
  const galleryImages = [
    {
      title: "Fresh Jalebis",
      description: "Our signature jalebis fresh from the kitchen",
      imageUrl: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800",
      order: 1,
      isActive: true,
    },
    {
      title: "Traditional Preparation",
      description: "Crafting jalebis the traditional way",
      imageUrl: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=800",
      order: 2,
      isActive: true,
    },
    {
      title: "Sweet Collection",
      description: "Our wide variety of traditional sweets",
      imageUrl: "https://images.unsplash.com/photo-1609501676725-7186f3a1f24f?w=800",
      order: 3,
      isActive: true,
    },
  ]

  for (const image of galleryImages) {
    await prisma.galleryImage.create({
      data: image,
    })
  }
  console.log("✅ Created gallery images")

  // Create store settings
  let settings = await prisma.storeSettings.findFirst()
  if (!settings) {
    settings = await prisma.storeSettings.create({
      data: {
        storeName: "Viraasat Jalebi Ghar",
        phone: "+91 98765 43210",
        whatsapp: "+91 98765 43210",
        email: "info@viraasatjalebighar.com",
        address: "123 Heritage Street, Old City, India",
        mapLink: "https://maps.google.com",
        timings: {
          open: "09:00",
          close: "21:00",
          days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        },
      },
    })
    console.log("✅ Created store settings")
  } else {
    console.log("✅ Store settings already exist")
  }

  // Create sample orders
  const orders = [
    {
      customerName: "Vikram Singh",
      phone: "+91 98765 12345",
      email: "vikram@example.com",
      items: [{ productId: "1", quantity: 2, name: "Classic Jalebi", price: 200 }],
      totalAmount: 400,
      notes: "Please deliver before 6 PM",
      status: "new",
    },
    {
      customerName: "Anjali Mehta",
      phone: "+91 98765 67890",
      items: [{ productId: "2", quantity: 1, name: "Kesar Jalebi", price: 300 }],
      totalAmount: 300,
      status: "in-progress",
    },
  ]

  for (const order of orders) {
    await prisma.orderRequest.create({
      data: order,
    })
  }
  console.log("✅ Created sample orders")

  console.log("🎉 Seed completed successfully!")
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
