import React, { useState } from 'react';
import {
  Search,
  Filter,
  Grid,
  List,
  Heart,
  ShoppingCart,
  Star,
  Eye,
  ChevronRight,
  Home,
  ArrowUpDown,
  Tag,
  Truck,
  Shield,
  Hammer,
  TreePine,
  Sofa
} from 'lucide-react';

import './ShopSection.css';

const ShopSection = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');

  const products = [
    {
      id: 1,
      name: 'Wooden Chair',
      category: 'Sofa',
      price: 2999,
      image: 'https://via.placeholder.com/200x200',
      rating: 4.5
    },
    {
      id: 2,
      name: 'Elegant Table',
      category: 'Wood',
      price: 4599,
      image: 'https://via.placeholder.com/200x200',
      rating: 4.2
    },
    {
      id: 3,
      name: 'Classic Couch',
      category: 'Sofa',
      price: 8999,
      image: 'https://via.placeholder.com/200x200',
      rating: 4.8
    }
  ];

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="shop-section">
      {/* Header */}
      <div className="shop-header">
        <div className="breadcrumbs">
          <Home size={18} /> <ChevronRight size={16} /> Shop
        </div>
        <div className="search-bar">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search product..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Filters and View Controls */}
      <div className="shop-controls">
        <div className="left-controls">
          <Filter size={18} />
          <span>Filters</span>
          <ArrowUpDown size={18} style={{ marginLeft: '1rem' }} />
          <span>Sort by</span>
        </div>
        <div className="right-controls">
          <Grid size={20} onClick={() => setViewMode('grid')} className={viewMode === 'grid' ? 'active' : ''} />
          <List size={20} onClick={() => setViewMode('list')} className={viewMode === 'list' ? 'active' : ''} />
        </div>
      </div>

      {/* Product Grid/List */}
      <div className={`product-container ${viewMode}`}>
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.image} alt={product.name} />
              <div className="overlay-icons">
                <Heart size={16} />
                <Eye size={16} />
                <ShoppingCart size={16} />
              </div>
            </div>
            <div className="product-info">
              <h4>{product.name}</h4>
              <div className="rating">
                <Star size={14} /> {product.rating}
              </div>
              <p>₹{product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShopSection;
