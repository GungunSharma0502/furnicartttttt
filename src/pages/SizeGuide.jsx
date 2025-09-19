import React, { useState } from 'react';
import { 
  Ruler,
  Home,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Maximize,
  Move3D,
  Grid,
  Calculator,
  Info,
  CheckCircle,
  AlertTriangle,
  Lightbulb,
  Download,
  FileText,
  Smartphone,
  Monitor,
  Sofa,
  Bed,
  Table,
  Armchair,
  Archive,
  Package
} from 'lucide-react';

const SizeGuide = () => {
  const [activeCategory, setActiveCategory] = useState('living-room');
  const [expandedSection, setExpandedSection] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState('living-room');

  const furnitureCategories = [
    {
      id: 'living-room',
      name: 'Living Room',
      icon: Sofa,
      items: [
        {
          name: 'Sofas',
          sizes: [
            { type: 'Loveseat', width: '48-60"', depth: '32-38"', height: '30-36"', seats: '2' },
            { type: 'Standard Sofa', width: '72-96"', depth: '32-40"', height: '30-36"', seats: '3' },
            { type: 'Sectional', width: '96-144"', depth: '32-40"', height: '30-36"', seats: '4-6' },
            { type: 'Sleeper Sofa', width: '72-90"', depth: '38-42"', height: '30-36"', seats: '3' }
          ]
        },
        {
          name: 'Coffee Tables',
          sizes: [
            { type: 'Small', width: '24-36"', depth: '16-24"', height: '14-18"', note: 'Perfect for small spaces' },
            { type: 'Medium', width: '36-48"', depth: '20-28"', height: '14-18"', note: 'Most popular size' },
            { type: 'Large', width: '48-60"', depth: '24-32"', height: '14-18"', note: 'For spacious rooms' },
            { type: 'Oversized', width: '60+"', depth: '32+"', height: '14-18"', note: 'Statement pieces' }
          ]
        }
      ]
    },
    {
      id: 'bedroom',
      name: 'Bedroom',
      icon: Bed,
      items: [
        {
          name: 'Beds',
          sizes: [
            { type: 'Twin', width: '39"', depth: '75"', height: '25"', mattress: '38" x 74"' },
            { type: 'Full', width: '54"', depth: '75"', height: '25"', mattress: '53" x 74"' },
            { type: 'Queen', width: '60"', depth: '80"', height: '25"', mattress: '59" x 79"' },
            { type: 'King', width: '76"', depth: '80"', height: '25"', mattress: '75" x 79"' },
            { type: 'California King', width: '72"', depth: '84"', height: '25"', mattress: '71" x 83"' }
          ]
        },
        {
          name: 'Dressers',
          sizes: [
            { type: 'Small', width: '30-40"', depth: '16-20"', height: '30-36"', drawers: '3-4' },
            { type: 'Medium', width: '40-50"', depth: '18-22"', height: '30-40"', drawers: '5-6' },
            { type: 'Large', width: '50-70"', depth: '18-22"', height: '30-40"', drawers: '7-9' }
          ]
        }
      ]
    },
    {
      id: 'dining-room',
      name: 'Dining Room',
      icon: Table,
      items: [
        {
          name: 'Dining Tables',
          sizes: [
            { type: 'Small (2-4 people)', width: '36-48"', depth: '36-48"', height: '28-30"', shape: 'Round/Square' },
            { type: 'Medium (4-6 people)', width: '48-72"', depth: '36-42"', height: '28-30"', shape: 'Rectangular' },
            { type: 'Large (6-8 people)', width: '72-96"', depth: '36-42"', height: '28-30"', shape: 'Rectangular' },
            { type: 'Extra Large (8-12 people)', width: '96-144"', depth: '42-48"', height: '28-30"', shape: 'Rectangular' }
          ]
        },
        {
          name: 'Dining Chairs',
          sizes: [
            { type: 'Standard', width: '16-20"', depth: '16-20"', height: '30-32"', seat: '17-19" high' },
            { type: 'Armchair', width: '20-24"', depth: '18-22"', height: '32-36"', seat: '17-19" high' },
            { type: 'Counter Stool', width: '14-18"', depth: '14-18"', height: '36-39"', seat: '24-26" high' },
            { type: 'Bar Stool', width: '14-18"', depth: '14-18"', height: '42-45"', seat: '28-30" high' }
          ]
        }
      ]
    },
    {
      id: 'storage',
      name: 'Storage',
      icon: Archive,
      items: [
        {
          name: 'Bookcases',
          sizes: [
            { type: 'Small', width: '24-30"', depth: '8-12"', height: '36-60"', shelves: '3-4' },
            { type: 'Standard', width: '30-36"', depth: '10-14"', height: '60-84"', shelves: '4-6' },
            { type: 'Large', width: '36-48"', depth: '12-16"', height: '84-96"', shelves: '6-8' }
          ]
        }
      ]
    }
  ];

  const measurementTips = [
    {
      title: 'Measure Your Space First',
      description: 'Always measure your room dimensions before selecting furniture. Include doorways, hallways, and staircases for delivery.',
      icon: Ruler,
      color: '#8B7355'
    },
    {
      title: 'Leave Walking Space',
      description: 'Maintain at least 30-36 inches of walking space around furniture for comfortable movement.',
      icon: Move3D,
      color: '#6B5B4F'
    },
    {
      title: 'Consider Proportions',
      description: 'Choose furniture that\'s proportional to your room size. Oversized pieces can overwhelm small spaces.',
      icon: Grid,
      color: '#8B7355'
    },
    {
      title: 'Account for Doors & Windows',
      description: 'Ensure furniture placement doesn\'t block natural light or interfere with door swings.',
      icon: Package,
      color: '#6B5B4F'
    }
  ];

  const roomGuidelines = {
    'living-room': {
      title: 'Living Room Guidelines',
      tips: [
        'Coffee table should be 14-18" from sofa',
        'TV viewing distance: 1.5-2.5x screen diagonal',
        'Area rug should extend at least 6" beyond furniture',
        'Side tables should be within arm\'s reach of seating'
      ]
    },
    'bedroom': {
      title: 'Bedroom Guidelines',
      tips: [
        'Leave 24" minimum walkway around bed',
        'Nightstand height should match mattress height',
        'Dresser needs 36" clearance for drawer opening',
        'Wardrobe doors need 24" clearance to open fully'
      ]
    },
    'dining-room': {
      title: 'Dining Room Guidelines',
      tips: [
        'Allow 24" per person at dining table',
        'Chairs need 32" from table edge to wall',
        'Chandelier should hang 30-36" above table',
        'Buffet should be 24-30" from dining table'
      ]
    }
  };

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <>
      <style jsx>{`
        .size-guide-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #2c2c2c 0%, #3a3a3a 25%, #8B7355 50%, #6B5B4F 75%, #1a1a1a 100%);
          background-attachment: fixed;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          position: relative;
          overflow-x: hidden;
        }

        .size-guide-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(circle at 20% 30%, rgba(139, 115, 85, 0.1) 0%, transparent 50%),
                      radial-gradient(circle at 80% 70%, rgba(107, 91, 79, 0.08) 0%, transparent 50%),
                      radial-gradient(circle at 50% 50%, rgba(44, 44, 44, 0.05) 0%, transparent 70%);
          pointer-events: none;
        }

        .guide-header {
          padding: 4rem 0 2rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .guide-header::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(245, 245, 220, 0.1) 90deg, transparent 180deg);
          animation: rotate 20s linear infinite;
          pointer-events: none;
        }

        @keyframes rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .hero-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
          animation: fadeInUp 0.8s ease;
          position: relative;
          z-index: 2;
        }

        .breadcrumb {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          margin-bottom: 2rem;
          color: #B8A082;
          font-size: 0.9rem;
        }

        .breadcrumb a {
          color: #D4C4A8;
          text-decoration: none;
          transition: color 0.3s ease;
          position: relative;
        }

        .breadcrumb a:hover {
          color: #F5F5DC;
        }

        .guide-title {
          font-size: 3.5rem;
          font-weight: 900;
          margin-bottom: 1rem;
          background: linear-gradient(135deg, #F5F5DC, #D4C4A8, #B8A082);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1.1;
          position: relative;
          animation: shimmer 3s ease-in-out infinite;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
        }

        @keyframes shimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .guide-subtitle {
          font-size: 1.3rem;
          color: #B8A082;
          margin-bottom: 2rem;
          line-height: 1.6;
          font-weight: 300;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
          max-width: 700px;
          margin-left: auto;
          margin-right: auto;
        }

        .content-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 2rem;
          position: relative;
          z-index: 2;
        }

        .guide-navigation {
          display: flex;
          justify-content: center;
          margin: 3rem 0;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .nav-button {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 1rem 2rem;
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.8), rgba(44, 44, 44, 0.9));
          border: 2px solid rgba(139, 115, 85, 0.3);
          border-radius: 50px;
          font-weight: 600;
          color: #D4C4A8;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          backdrop-filter: blur(10px);
          position: relative;
          overflow: hidden;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }

        .nav-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(245, 245, 220, 0.1), transparent);
          transition: left 0.6s ease;
        }

        .nav-button:hover::before {
          left: 100%;
        }

        .nav-button.active {
          background: linear-gradient(135deg, #8B7355, #6B5B4F, #4A4A4A);
          color: #F5F5DC;
          border-color: #B8A082;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(139, 115, 85, 0.4);
        }

        .nav-button:hover:not(.active) {
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.3), rgba(107, 91, 79, 0.4));
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
          border-color: rgba(212, 196, 168, 0.5);
        }

        .measurement-tips {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
          margin-bottom: 4rem;
        }

        .tip-card {
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.9), rgba(44, 44, 44, 0.95));
          backdrop-filter: blur(15px);
          padding: 2.5rem 2rem;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(139, 115, 85, 0.2);
          text-align: center;
          transition: all 0.4s ease;
          position: relative;
          overflow: hidden;
        }

        .tip-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
          transform: scaleX(0);
          transition: transform 0.3s ease;
        }

        .tip-card:hover::before {
          transform: scaleX(1);
        }

        .tip-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.4);
          border-color: rgba(139, 115, 85, 0.4);
        }

        .tip-icon {
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
          color: #F5F5DC;
          width: 80px;
          height: 80px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          transition: all 0.3s ease;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
        }

        .tip-card:hover .tip-icon {
          transform: scale(1.1) rotate(5deg);
          box-shadow: 0 6px 24px rgba(139, 115, 85, 0.4);
        }

        .tip-title {
          font-size: 1.4rem;
          font-weight: 700;
          color: #F5F5DC;
          margin-bottom: 1rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .tip-description {
          color: #D4C4A8;
          line-height: 1.6;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .furniture-section {
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.9), rgba(44, 44, 44, 0.95));
          backdrop-filter: blur(15px);
          border-radius: 24px;
          padding: 3rem;
          margin-bottom: 4rem;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(139, 115, 85, 0.2);
          position: relative;
          overflow: hidden;
        }

        .furniture-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(139, 115, 85, 0.5), transparent);
          opacity: 0.8;
        }

        .section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 2rem;
          cursor: pointer;
          padding: 1rem;
          border-radius: 12px;
          transition: all 0.3s ease;
        }

        .section-header:hover {
          background: rgba(139, 115, 85, 0.1);
        }

        .section-title-group {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .section-icon {
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
          color: #F5F5DC;
          width: 50px;
          height: 50px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
        }

        .section-title {
          font-size: 1.8rem;
          font-weight: 700;
          color: #F5F5DC;
          margin: 0;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
        }

        .furniture-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
        }

        .furniture-item {
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.5), rgba(44, 44, 44, 0.7));
          border-radius: 16px;
          padding: 2rem;
          border: 1px solid rgba(139, 115, 85, 0.2);
          transition: all 0.3s ease;
        }

        .furniture-item:hover {
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.1), rgba(107, 91, 79, 0.15));
          border-color: rgba(139, 115, 85, 0.4);
          transform: translateY(-2px);
        }

        .furniture-name {
          font-size: 1.4rem;
          font-weight: 700;
          color: #F5F5DC;
          margin-bottom: 1.5rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .size-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 1rem;
        }

        .size-table th {
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.2), rgba(107, 91, 79, 0.15));
          color: #F5F5DC;
          padding: 1rem;
          text-align: left;
          font-weight: 600;
          border: 1px solid rgba(139, 115, 85, 0.3);
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .size-table td {
          color: #D4C4A8;
          padding: 1rem;
          border: 1px solid rgba(139, 115, 85, 0.2);
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .size-table tr:hover {
          background: rgba(139, 115, 85, 0.05);
        }

        .room-guidelines {
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.15), rgba(107, 91, 79, 0.2));
          border: 1px solid rgba(139, 115, 85, 0.3);
          border-radius: 16px;
          padding: 2rem;
          margin-top: 2rem;
        }

        .guidelines-title {
          font-size: 1.3rem;
          font-weight: 700;
          color: #F5F5DC;
          margin-bottom: 1rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .guidelines-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .guidelines-list li {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: #D4C4A8;
          margin-bottom: 0.75rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .action-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          margin: 3rem 0;
          flex-wrap: wrap;
        }

        .action-button {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem 2rem;
          background: linear-gradient(135deg, #6B5B4F, #8B7355);
          color: #F5F5DC;
          border: none;
          border-radius: 50px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          text-decoration: none;
          position: relative;
          overflow: hidden;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
        }

        .action-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(245, 245, 220, 0.2), transparent);
          transition: left 0.6s ease;
        }

        .action-button:hover::before {
          left: 100%;
        }

        .action-button:hover {
          transform: translateY(-3px) scale(1.05);
          box-shadow: 0 12px 30px rgba(139, 115, 85, 0.4);
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 768px) {
          .guide-title {
            font-size: 2.5rem;
            flex-direction: column;
            gap: 0.5rem;
          }

          .guide-subtitle {
            font-size: 1.2rem;
          }

          .content-container {
            padding: 0 1rem;
          }

          .furniture-section {
            padding: 2rem;
          }

          .measurement-tips {
            grid-template-columns: 1fr;
          }

          .furniture-grid {
            grid-template-columns: 1fr;
          }

          .guide-navigation {
            flex-direction: column;
            align-items: center;
          }

          .nav-button {
            width: 200px;
            justify-content: center;
          }

          .size-table {
            font-size: 0.9rem;
          }

          .size-table th,
          .size-table td {
            padding: 0.75rem;
          }
        }

        @media (max-width: 480px) {
          .guide-title {
            font-size: 2rem;
          }

          .section-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }

          .action-buttons {
            flex-direction: column;
            align-items: center;
          }

          .action-button {
            width: 200px;
            justify-content: center;
          }
        }
      `}</style>

      <div className="size-guide-container">
        {/* Header */}
        <div className="guide-header">
          <div className="hero-content">
            <div className="breadcrumb">
              <Home size={16} />
              <ChevronRight size={16} />
              <a href="#" onClick={(e) => e.preventDefault()}>Customer Service</a>
              <ChevronRight size={16} />
              <span>Size Guide</span>
            </div>
            <h1 className="guide-title">
              <Ruler size={40} />
              Furniture Size Guide
            </h1>
            <p className="guide-subtitle">
              Find the perfect fit for your space with our comprehensive sizing guide. Every room deserves furniture that feels just right.
            </p>
          </div>
        </div>

        <div className="content-container">
          {/* Measurement Tips */}
          <div className="measurement-tips">
            {measurementTips.map((tip, index) => {
              const Icon = tip.icon;
              return (
                <div key={index} className="tip-card">
                  <div className="tip-icon">
                    <Icon size={32} />
                  </div>
                  <h3 className="tip-title">{tip.title}</h3>
                  <p className="tip-description">{tip.description}</p>
                </div>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="guide-navigation">
            {furnitureCategories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  className={`nav-button ${activeCategory === category.id ? 'active' : ''}`}
                  onClick={() => {
                    setActiveCategory(category.id);
                    setSelectedRoom(category.id);
                  }}
                >
                  <Icon size={20} />
                  {category.name}
                </button>
              );
            })}
          </div>

          {/* Furniture Categories */}
          {furnitureCategories.map((category) => {
            if (activeCategory !== category.id) return null;
            
            return (
              <div key={category.id} className="furniture-section">
                <div className="furniture-grid">
                  {category.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="furniture-item">
                      <h3 className="furniture-name">{item.name}</h3>
                      <table className="size-table">
                        <thead>
                          <tr>
                            <th>Type</th>
                            <th>Width</th>
                            <th>Depth</th>
                            <th>Height</th>
                            {item.sizes[0].seats && <th>Seats</th>}
                            {item.sizes[0].mattress && <th>Mattress</th>}
                            {item.sizes[0].drawers && <th>Drawers</th>}
                            {item.sizes[0].shape && <th>Shape</th>}
                            {item.sizes[0].note && <th>Notes</th>}
                          </tr>
                        </thead>
                        <tbody>
                          {item.sizes.map((size, sizeIndex) => (
                            <tr key={sizeIndex}>
                              <td>{size.type}</td>
                              <td>{size.width}</td>
                              <td>{size.depth}</td>
                              <td>{size.height}</td>
                              {item.sizes[0].seats && <td>{size.seats || '-'}</td>}
                              {item.sizes[0].mattress && <td>{size.mattress || '-'}</td>}
                              {item.sizes[0].drawers && <td>{size.drawers || '-'}</td>}
                              {item.sizes[0].shape && <td>{size.shape || '-'}</td>}
                              {item.sizes[0].note && <td>{size.note || '-'}</td>}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      {/* Action buttons go here, outside the table */}
                      <div className="action-buttons">
                        <button className="action-button">
                          <Download size={20} />
                          Download Size Chart
                        </button>
                        <button className="action-button">
                          <FileText size={20} />
                          Print Guide
                        </button>
                        <button className="action-button">
                          <Calculator size={20} />
                          Room Planner
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Action Buttons */}
          <div className="action-buttons">
            <button className="action-button">
              <Download size={20} />
              Download Size Chart
            </button>
            <button className="action-button">
              <FileText size={20} />
              Print Guide
            </button>
            <button className="action-button">
              <Calculator size={20} />
              Room Planner
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default SizeGuide;