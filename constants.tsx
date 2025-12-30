
import React from 'react';
import { Coffee, Utensils, Egg, Sun, Package, MapPin, Phone, Menu } from 'lucide-react';
import { MenuCategory, Review } from './types';

export const CAFE_INFO = {
  name: "Vohuman Cafe",
  marathiName: "वहुमन कॅफे",
  tagline: "The Soul of Pune's Breakfast Culture",
  rating: "4.3",
  reviewsCount: "14,900+",
  status: "Open from 6:00 AM",
  phone: "+91 20 2616 0143",
  address: "Millennium Star, Near Ruby Hall Clinic, Sassoon Road, Pune, Maharashtra 411001",
  coordinates: {
    lat: 18.5312,
    lng: 73.8741
  },
  heroImage: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop",
  aboutImage: "https://images.unsplash.com/photo-1507133750040-4a8f57021571?q=80&w=1974&auto=format&fit=crop"
};

export const HIGHLIGHTS = [
  { icon: <Package className="w-6 h-6" />, title: "Famous Bun Maska" },
  { icon: <Coffee className="w-6 h-6" />, title: "Irani Chai" },
  { icon: <Egg className="w-6 h-6" />, title: "Classic Omelettes" },
  { icon: <Sun className="w-6 h-6" />, title: "Early Hours" },
];

export const MENU_DATA: MenuCategory[] = [
  {
    title: "The Classics",
    items: [
      { 
        name: "Bun Maska", 
        price: "₹40", 
        description: "Freshly baked buns loaded with salted butter. The heart of Vohuman.",
        image: "https://images.unsplash.com/photo-1603532648955-039310d9ed75?q=80&w=1974&auto=format&fit=crop"
      },
      { 
        name: "Irani Chai", 
        price: "₹25", 
        description: "Rich, milky tea brewed to perfection using our secret heritage recipe.",
        image: "https://images.unsplash.com/photo-1594631252845-ff1f281df83f?q=80&w=1974&auto=format&fit=crop"
      }
    ]
  },
  {
    title: "Signature Eggs",
    items: [
      { 
        name: "Cheese Omelette", 
        price: "₹110", 
        description: "Our legendary two-egg omelette oozing with melting cheese.",
        image: "https://images.unsplash.com/photo-1510629954389-c1e0da47d4ec?q=80&w=1974&auto=format&fit=crop"
      },
      { 
        name: "Egg Bhurji", 
        price: "₹90", 
        description: "Spicy Indian-style scrambled eggs tossed with onions and chilies.",
        image: "https://images.unsplash.com/photo-1632233035672-04571ea86d5c?q=80&w=1974&auto=format&fit=crop"
      }
    ]
  }
];

export const POPULAR_ITEMS = [
  "Bun Maska & Irani Chai",
  "Two-Egg Cheese Omelette",
  "Egg Bhurji",
  "Butter Bread"
];

export const REVIEWS: Review[] = [
  { name: "Aditya S.", text: "The Bun Maska here is non-negotiable. Best breakfast in Pune for over 40 years.", rating: 5 },
  { name: "Priya M.", text: "Early morning vibes are unmatched. The Irani chai wakes you up like nothing else.", rating: 4 },
  { name: "Sameer K.", text: "Affordable, honest, and legendary. Don't expect fancy chairs, expect great taste.", rating: 5 }
];
