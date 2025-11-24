import React, { useState } from 'react';
import './Home.css';

import heroImage from '../assets/images/hero.jpg';
import pizzaImage from '../assets/images/pizza.jpg';
import burgerImage from '../assets/images/burger.jpg';
import sushiImage from '../assets/images/sushi.jpg';
import pastaImage from '../assets/images/pasta.jpg';
import saladImage from '../assets/images/salad.jpg';
import restaurant1Image from '../assets/images/restaurant1.jpg';
import restaurant2Image from '../assets/images/restaurant2.jpg';

const foodImages = {
  hero: heroImage, 
  pizza: pizzaImage,
  burger: burgerImage,
  sushi: sushiImage,
  pasta: pastaImage,
  salad: saladImage,
  restaurant1: restaurant1Image,
  restaurant2: restaurant2Image,
};

// --- DUMMY DATA (UNMODIFIED) ---
const restaurants = [
  { id: 1, name: "Pizza Palace", cuisine: "Italian", rating: 4.5, deliveryTime: "25-35 min", deliveryFee: 2.99, image: foodImages.pizza },
  { id: 2, name: "Burger Kingdom", cuisine: "American", rating: 4.3, deliveryTime: "20-30 min", deliveryFee: 1.99, image: foodImages.burger },
  { id: 3, name: "Sushi Master", cuisine: "Japanese", rating: 4.7, deliveryTime: "30-40 min", deliveryFee: 3.49, image: foodImages.sushi },
  { id: 4, name: "Pasta Paradise", cuisine: "Italian", rating: 4.4, deliveryTime: "25-35 min", deliveryFee: 2.49, image: foodImages.pasta },
  { id: 5, name: "Fresh & Healthy", cuisine: "Healthy", rating: 4.6, deliveryTime: "15-25 min", deliveryFee: 1.49, image: foodImages.salad },
  { id: 6, name: "BBQ Grill House", cuisine: "Barbecue", rating: 4.8, deliveryTime: "35-45 min", deliveryFee: 3.99, image: foodImages.restaurant1 }
];

const categories = [
  { name: "Pizza", image: foodImages.pizza, count: 15 },
  { name: "Burgers", image: foodImages.burger, count: 12 },
  { name: "Sushi", image: foodImages.sushi, count: 8 },
  { name: "Pasta", image: foodImages.pasta, count: 10 },
  { name: "Salads", image: foodImages.salad, count: 6 },
  { name: "Desserts", image: foodImages.restaurant2, count: 9 }
];
// ------------------------------------

function Home() {
    //  Added state for the address input
    const [address, setAddress] = useState('');
    const [orders, setOrders] = useState([]);

    const handleOrder = (restaurant) => {
        setOrders(prev => [...prev, restaurant]);
        alert(`✅ Added "${restaurant.name}" to your order!`);
    };

    //  Function to handle the search bar action
    const handleSearch = () => {
        if (address.trim() === '') {
            alert("Please enter a valid delivery address.");
            return;
        }

        //  Real-World Logic Placeholder:
        console.log(`Searching for restaurants near: ${address}`);
        alert(`Searching for restaurants near: ${address}`);
        // In a live app, this would trigger an API call and likely redirect.
    };

    const totalItems = orders.length;
    const totalCost = orders.reduce((sum, item) => sum + item.deliveryFee, 0); // Example calculation

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero" style={{ backgroundImage: `url(${foodImages.hero})` }}>
                <div className="hero-overlay">
                    <div className="hero-content">
                        <h1>Delicious Food Delivered to You</h1>
                        <p>Fast, fresh, and fabulous meals from your favorite local restaurants</p>
                        
                        {/*  UPDATED Search Bar to be functional */}
                        <div className="search-bar">
                            <input 
                                type="text" 
                                placeholder="🔍 Enter your delivery address..." 
                                value={address} // ⬅️ Controlled component
                                onChange={(e) => setAddress(e.target.value)} // ⬅️ Update state
                            />
                            <button 
                                className="find-food-btn" 
                                onClick={handleSearch} // ⬅️ Call handler
                            >
                                Find Food
                            </button>
                        </div>
                        
                        {/*  UPDATED Cart summary */}
                        <div className="cart-summary">
                            <button
                                className="cart-btn"
                                onClick={() => alert(`You have ${totalItems} item(s) in your cart with a total delivery cost of $${totalCost.toFixed(2)}.`)}
                            >
                                Cart: {totalItems} item(s)
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Food Categories (Unmodified) */}
            <section className="categories">
                <div className="container">
                    <h2>Browse by Category</h2>
                    <div className="category-grid">
                        {categories.map((category, index) => (
                            <div key={index} className="category-card">
                                <div className="category-image">
                                    <img src={category.image} alt={category.name} />
                                    <div className="category-overlay">
                                        <h3>{category.name}</h3>
                                        <span>{category.count} restaurants</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Restaurants (Unmodified) */}
            <section className="featured-restaurants">
                <div className="container">
                    <h2>Popular Restaurants</h2>
                    <p className="section-subtitle">Discover the most loved restaurants in your area</p>
                    <div className="restaurant-grid">
                        {restaurants.map(restaurant => (
                            <div key={restaurant.id} className="restaurant-card">
                                <div className="card-image">
                                    <img src={restaurant.image} alt={restaurant.name} />
                                    <div className="card-overlay">
                                        <span className="rating">⭐ {restaurant.rating}</span>
                                        <span className="delivery-time">🕒 {restaurant.deliveryTime}</span>
                                    </div>
                                </div>
                                <div className="card-content">
                                    <h3>{restaurant.name}</h3>
                                    <p className="cuisine">{restaurant.cuisine}</p>
                                    <div className="restaurant-info">
                                        <span className="delivery-fee">Delivery: ${restaurant.deliveryFee.toFixed(2)}</span>
                                        <span className="min-order">Min: $15.00</span>
                                    </div>
                                    <button className="order-btn" onClick={() => handleOrder(restaurant)}>
                                        Order Now
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Promo Banner (Unmodified) */}
            <section className="promo-banner">
                <div className="container">
                    <div className="promo-content">
                        <h2>Get 20% Off Your First Order!</h2>
                        <p>Use code: WELCOME20 at checkout</p>
                        <button className="cta-button">Order Now</button>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;