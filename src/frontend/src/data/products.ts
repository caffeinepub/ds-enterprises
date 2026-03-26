export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  comparisonPlatform?: string;
  image: string;
  category: "new" | "used" | "accessory";
  condition?: "Excellent" | "Good" | "Budget";
  rating: number;
  reviews: number;
  batteryHealth?: number;
  brand?: string;
  badge?: string;
}

export const secondHandPhones: Product[] = [
  {
    id: "sh-1",
    name: "Redmi Note 9 Pro Max 6/64GB",
    price: 6999,
    originalPrice: 9999,
    image:
      "/assets/uploads/7d5a3c39-2827-4298-b958-443751f7a933-019d2824-d5c6-710f-8046-bec7c1b6234f-2.jpeg",
    category: "used",
    condition: "Good",
    rating: 4.2,
    reviews: 38,
    batteryHealth: 87,
    brand: "Redmi",
    badge: "IMEI Verified",
  },
  {
    id: "sh-2",
    name: "POCO C75 5G 4/64GB",
    price: 7499,
    originalPrice: 10999,
    image:
      "/assets/uploads/2bb26052-6c01-4b24-ae28-98f80cac28bf-019d2824-dedc-764e-ba03-dac9f9ca3279-6.jpeg",
    category: "used",
    condition: "Excellent",
    rating: 4.5,
    reviews: 54,
    batteryHealth: 94,
    brand: "POCO",
    badge: "5G Ready",
  },
  {
    id: "sh-3",
    name: "Vivo Y21A 4/64GB",
    price: 5999,
    originalPrice: 8499,
    image:
      "/assets/uploads/949fdd68-2dd7-4f1a-9521-a35e1f4891c2-019d2824-deb7-70b9-87a2-7f04f877dd0c-8.jpeg",
    category: "used",
    condition: "Good",
    rating: 4.0,
    reviews: 27,
    batteryHealth: 82,
    brand: "Vivo",
  },
];

export const accessories: Product[] = [
  {
    id: "acc-1",
    name: "Realme C-to-C SUPERVOOC Cable 1m",
    price: 299,
    image:
      "/assets/uploads/c0873611-5960-468a-a04d-9a6660beaf3b-019d2824-d29e-75b5-800c-08877e408365-1.jpeg",
    category: "accessory",
    rating: 4.3,
    reviews: 112,
    brand: "Realme",
  },
  {
    id: "acc-2",
    name: "Realme SUPERVOOC 45W Power Adapter",
    price: 699,
    originalPrice: 999,
    image:
      "/assets/uploads/4986d233-1e1b-47a5-ae71-404a1c59f2d8-019d2824-d7c1-7068-ae1f-6dc04f4f643e-3.jpeg",
    category: "accessory",
    rating: 4.5,
    reviews: 87,
    brand: "Realme",
    badge: "Fast Charge",
  },
  {
    id: "acc-3",
    name: "EVM EnConnect 10000mAh 22.5W Power Bank",
    price: 1299,
    originalPrice: 1699,
    image:
      "/assets/uploads/051c52bf-e849-4b38-8d5b-0701b1f24c20-019d2824-d911-7569-8e2b-3cda5e17858e-4.jpeg",
    category: "accessory",
    rating: 4.4,
    reviews: 65,
    brand: "EVM",
  },
  {
    id: "acc-4",
    name: "OPPO SUPERVOOC 80W Power Adapter",
    price: 899,
    originalPrice: 1199,
    image:
      "/assets/uploads/c342338d-df37-4663-8292-1e605b38b3c6-019d2824-d9b4-744a-a683-65c523be9407-5.jpeg",
    category: "accessory",
    rating: 4.6,
    reviews: 143,
    brand: "OPPO",
    badge: "80W Turbo",
  },
  {
    id: "acc-5",
    name: "Vivo 120W USB-C FlashCharge Cable",
    price: 599,
    image:
      "/assets/uploads/e1572107-deff-4950-98e0-173d489bc7ff-019d2824-dec3-71dc-b881-f546be95ee7f-7.jpeg",
    category: "accessory",
    rating: 4.3,
    reviews: 78,
    brand: "Vivo",
    badge: "120W",
  },
  {
    id: "acc-6",
    name: "OnePlus SUPERVOOC 80W Adapter",
    price: 899,
    originalPrice: 1299,
    image:
      "/assets/uploads/2b4edba3-d651-4f40-8b73-74dc1f0192b0-019d2824-dfaa-7690-b353-42610dc7b1e9-9.jpeg",
    category: "accessory",
    rating: 4.7,
    reviews: 201,
    brand: "OnePlus",
    badge: "80W",
  },
  {
    id: "acc-7",
    name: "OnePlus SUPERVOOC 120W Charger Set",
    price: 1499,
    originalPrice: 1999,
    image:
      "/assets/uploads/f44eb146-05ec-4bfe-a5a0-409a4b370a4e-019d2824-e272-740b-86d2-6f29f5131a0f-10.jpeg",
    category: "accessory",
    rating: 4.8,
    reviews: 334,
    brand: "OnePlus",
    badge: "120W",
  },
  {
    id: "acc-8",
    name: "OPPO SUPERVOOC 100W Power Adapter",
    price: 999,
    originalPrice: 1399,
    image:
      "/assets/uploads/f130be40-1899-4c41-af2a-c7fbb6ad3836-019d2824-e35f-74b4-993d-3353c4399271-11.jpeg",
    category: "accessory",
    rating: 4.5,
    reviews: 98,
    brand: "OPPO",
    badge: "100W",
  },
  {
    id: "acc-9",
    name: "Google 30W USB-C Charger",
    price: 799,
    image:
      "/assets/uploads/fb28d631-446a-4381-a418-0992cac9b74c-019d2824-e47d-70af-9672-73d5df3b6ac4-12.jpeg",
    category: "accessory",
    rating: 4.4,
    reviews: 56,
    brand: "Google",
  },
  {
    id: "acc-10",
    name: "Google 45W Charger",
    price: 999,
    originalPrice: 1299,
    image:
      "/assets/uploads/3c55efef-ef1f-45f0-a968-ce68cac9e532-019d2824-e4c3-748d-9841-41baaa8a18b6-13.jpeg",
    category: "accessory",
    rating: 4.6,
    reviews: 72,
    brand: "Google",
    badge: "45W",
  },
];

export const newPhones: Product[] = [
  {
    id: "new-1",
    name: "Realme P4 5G (128GB, 6GB RAM)",
    price: 16999,
    originalPrice: 18999,
    comparisonPlatform: "addmecart",
    image:
      "/assets/uploads/img_0220-019d284d-cff1-71e9-9abc-1428291b7cf2-1.png",
    category: "new",
    rating: 4.9,
    reviews: 50,
    brand: "Realme",
    badge: "5G",
  },
  {
    id: "new-2",
    name: "Realme P3 5G (256GB, 8GB RAM)",
    price: 16499,
    originalPrice: 18499,
    comparisonPlatform: "addmecart",
    image:
      "/assets/uploads/img_0224-019d284d-d1e4-73fe-9ea0-d46e8e6afcdb-2.png",
    category: "new",
    rating: 4.8,
    reviews: 277,
    brand: "Realme",
    badge: "IP69",
  },
  {
    id: "new-3",
    name: "Vivo T4R 5G (128GB)",
    price: 18999,
    originalPrice: 20999,
    comparisonPlatform: "Gadgets Now",
    image:
      "/assets/uploads/img_0219-019d284d-dac8-7776-bd73-f886fa256926-4.png",
    category: "new",
    rating: 4.9,
    reviews: 18,
    brand: "Vivo",
    badge: "5G",
  },
  {
    id: "new-4",
    name: "Redmi Note 15 5G (128GB, 8GB RAM)",
    price: 20899,
    originalPrice: 22899,
    comparisonPlatform: "CrazzyHub",
    image:
      "/assets/uploads/img_0221-019d284d-ddfd-70d2-880d-fd69ce289d79-7.png",
    category: "new",
    rating: 4.8,
    reviews: 3800,
    brand: "Redmi",
    badge: "108MP",
  },
];
