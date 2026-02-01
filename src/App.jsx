import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [content, setContent] = useState({
    hero: {
      title: 'Welcome to Our Restaurant',
      subtitle: 'Experience culinary excellence',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200'
    },
    about: {
      title: 'About Us',
      description: 'We serve the finest cuisine with passion and dedication. Our chefs use only the freshest ingredients to create memorable dining experiences.'
    },
    menu: [
      { id: 1, name: 'Grilled Salmon', price: '$28', description: 'Fresh Atlantic salmon with seasonal vegetables', category: 'Main Course' },
      { id: 2, name: 'Beef Tenderloin', price: '$35', description: 'Premium beef with truffle sauce', category: 'Main Course' },
      { id: 3, name: 'Caesar Salad', price: '$12', description: 'Classic Caesar with homemade dressing', category: 'Appetizer' },
      { id: 4, name: 'Chocolate Lava Cake', price: '$10', description: 'Warm chocolate cake with vanilla ice cream', category: 'Dessert' }
    ],
    contact: {
      phone: '+1 (555) 123-4567',
      email: 'info@restaurant.com',
      address: '123 Culinary Street, Food City, FC 12345',
      hours: 'Mon-Sun: 11:00 AM - 10:00 PM'
    }
  });

  // Load content from CMS API if available
  useEffect(() => {
    const loadContent = async () => {
      try {
        const siteId = window.SITE_ID || new URLSearchParams(window.location.search).get('siteId');
        if (siteId) {
          const response = await fetch(`/api/sites/${siteId}/content`);
          if (response.ok) {
            const data = await response.json();
            if (data.data) {
              setContent(prev => ({ ...prev, ...data.data }));
            }
          }
        }
      } catch {
        console.log('Using default content');
      }
    };
    loadContent();
  }, []);

  return (
    <div className="restaurant">
      {/* Hero Section */}
      <section className="hero" style={{ backgroundImage: `url(${content.hero.image})` }}>
        <div className="hero-overlay">
          <h1>{content.hero.title}</h1>
          <p>{content.hero.subtitle}</p>
          <button className="cta-button">Reserve a Table</button>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <div className="container">
          <h2>{content.about.title}</h2>
          <p>{content.about.description}</p>
        </div>
      </section>

      {/* Menu Section */}
      <section className="menu">
        <div className="container">
          <h2>Our Menu</h2>
          <div className="menu-grid">
            {content.menu.map(item => (
              <div key={item.id} className="menu-item">
                <div className="menu-item-header">
                  <h3>{item.name}</h3>
                  <span className="price">{item.price}</span>
                </div>
                <p className="category">{item.category}</p>
                <p className="description">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact">
        <div className="container">
          <h2>Visit Us</h2>
          <div className="contact-grid">
            <div className="contact-item">
              <h3>Phone</h3>
              <p>{content.contact.phone}</p>
            </div>
            <div className="contact-item">
              <h3>Email</h3>
              <p>{content.contact.email}</p>
            </div>
            <div className="contact-item">
              <h3>Address</h3>
              <p>{content.contact.address}</p>
            </div>
            <div className="contact-item">
              <h3>Hours</h3>
              <p>{content.contact.hours}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>&copy; 2024 Restaurant. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
