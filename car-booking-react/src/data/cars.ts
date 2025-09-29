export interface Car {
  id: number;
  name: string;
  year: string;
  price: number;
  monthlyPrice: number;
  image: string;
  category: string;
  features: string[];
}

export interface Category {
  id: string;
  name: string;
}

export const cars: Car[] = [
  {
    id: 1,
    name: "McLaren 720S",
    year: "2019",
    price: 50000,
    monthlyPrice: 5000000,
    image: "/CAR IMAGES/mclaren.jpg",
    category: "supercar",
    features: ["Automatic", "2 Seats", "V8 Engine"]
  },
  {
    id: 2,
    name: "Ferrari F8 Spider",
    year: "2019",
    price: 50000,
    monthlyPrice: 75000000,
    image: "/CAR IMAGES/ferrari-f8-spider-9.webp",
    category: "supercar",
    features: ["Automatic", "2 Seats", "V8 Engine"]
  },
  {
    id: 3,
    name: "Ferrari 812",
    year: "2019",
    price: 65000,
    monthlyPrice: 70000000,
    image: "/CAR IMAGES/ferrari812.jpg",
    category: "supercar",
    features: ["Automatic", "2 Seats", "V12 Engine"]
  },
  {
    id: 4,
    name: "Bugatti Chiron",
    year: "2019",
    price: 60000,
    monthlyPrice: 500000000,
    image: "/CAR IMAGES/buggati chiron.jpg",
    category: "hypercar",
    features: ["Automatic", "2 Seats", "W16 Engine"]
  },
  {
    id: 5,
    name: "Lamborghini Sian",
    year: "2019",
    price: 50000,
    monthlyPrice: 500000000,
    image: "/CAR IMAGES/lamborgini sian.jpg",
    category: "hypercar",
    features: ["Automatic", "2 Seats", "V12 Hybrid"]
  },
  {
    id: 6,
    name: "BMW M8",
    year: "2019",
    price: 50000,
    monthlyPrice: 6000000,
    image: "/CAR IMAGES/bg.jpg",
    category: "luxury",
    features: ["Automatic", "4 Seats", "V8 Engine"]
  },
  {
    id: 7,
    name: "Mercedes AMG Project One",
    year: "2019",
    price: 50000,
    monthlyPrice: 550000,
    image: "/CAR IMAGES/mercedes.jpg",
    category: "hypercar",
    features: ["Automatic", "2 Seats", "Hybrid V6"]
  },
  {
    id: 8,
    name: "Ford Mustang GT",
    year: "2019",
    price: 50000,
    monthlyPrice: 4000000,
    image: "/CAR IMAGES/mustang gt.jpg",
    category: "muscle",
    features: ["Manual", "4 Seats", "V8 Engine"]
  }
];

export const categories: Category[] = [
  { id: 'all', name: 'All Cars' },
  { id: 'supercar', name: 'Supercars' },
  { id: 'hypercar', name: 'Hypercars' },
  { id: 'luxury', name: 'Luxury' },
  { id: 'muscle', name: 'Muscle Cars' }
];
