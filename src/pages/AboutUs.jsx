import React, { useState } from 'react';
import { 
  Award,
  Users,
  Heart,
  Leaf,
  Star,
  Shield,
  Target,
  Zap,
  Clock,
  Globe,
  TreePine,
  Hammer,
  Sparkles,
  CheckCircle,
  ChevronRight,
  Home,
  Calendar,
  MapPin
} from 'lucide-react';

const AboutUs = () => {
  const [activeTab, setActiveTab] = useState('story');

  const values = [
    {
      icon: Heart,
      title: 'Craftsmanship',
      description: 'Every piece is meticulously crafted by skilled artisans who pour their heart into creating furniture that lasts generations.'
    },
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'We source materials responsibly and use eco-friendly processes to minimize our environmental impact while creating beautiful furniture.'
    },
    {
      icon: Star,
      title: 'Quality',
      description: 'Premium materials, rigorous quality control, and attention to detail ensure every piece meets our exacting standards.'
    },
    {
      icon: Shield,
      title: 'Reliability',
      description: 'With decades of experience and thousands of satisfied customers, we stand behind every piece we create.'
    }
  ];

  const milestones = [
    { year: '1985', event: 'Founded FurniCraft in a small workshop' },
    { year: '1995', event: 'Expanded to custom furniture designs' },
    { year: '2005', event: 'Opened our flagship showroom' },
    { year: '2015', event: 'Launched sustainable furniture line' },
    { year: '2020', event: 'Reached 50,000+ satisfied customers' },
    { year: '2025', event: 'Leading eco-friendly furniture innovation' }
  ];

  const weekJourney = [
    {
      week: 'Week 1',
      date: 'June 15-21, 2025',
      title: 'Planning & Design Phase',
      description: 'Initial consultation, design conceptualization, and material selection with our expert team.',
      icon: Target
    },
    {
      week: 'Week 2',
      date: 'June 22-28, 2025',
      title: 'Material Sourcing',
      description: 'Carefully sourcing premium sustainable materials from our trusted suppliers worldwide.',
      icon: TreePine
    },
    {
      week: 'Week 3',
      date: 'June 29 - July 5, 2025',
      title: 'Precision Crafting',
      description: 'Master artisans begin the meticulous handcrafting process with traditional techniques.',
      icon: Hammer
    },
    {
      week: 'Week 4',
      date: 'July 6-12, 2025',
      title: 'Assembly & Refinement',
      description: 'Careful assembly and detailed refinement to ensure every joint and finish is perfect.',
      icon: Zap
    },
    {
      week: 'Week 5',
      date: 'July 13-19, 2025',
      title: 'Quality Control',
      description: 'Rigorous quality testing and inspection to meet our exacting standards.',
      icon: Shield
    },
    {
      week: 'Week 6',
      date: 'July 20-26, 2025',
      title: 'Final Touches',
      description: 'Adding final decorative elements and protective coatings for longevity.',
      icon: Star
    },
    {
      week: 'Week 7',
      date: 'July 27 - August 1, 2025',
      title: 'Delivery Preparation',
      description: 'Professional packaging and preparation for safe delivery to your home.',
      icon: CheckCircle
    }
  ];

  const stats = [
    { number: '40+', label: 'Years of Excellence' },
    { number: '50,000+', label: 'Happy Customers' },
    { number: '500+', label: 'Furniture Designs' },
    { number: '100%', label: 'Quality Guarantee' }
  ];

  const team = [
    {
      name: 'Michael Chen',
      role: 'Master Craftsman & Founder',
      description: 'With 40+ years of woodworking expertise, Michael founded FurniCraft with a vision to create timeless furniture pieces.'
    },
    {
      name: 'Sarah Rodriguez',
      role: 'Design Director',
      description: 'Sarah brings modern aesthetics to traditional craftsmanship, leading our design team to create innovative furniture solutions.'
    },
    {
      name: 'James Thompson',
      role: 'Sustainability Manager',
      description: 'James ensures our eco-friendly practices, managing sustainable sourcing and environmentally conscious production methods.'
    }
  ];

  return (
    <>
      <style jsx>{`
        .about-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #2c2c2c 0%, #3a3a3a 25%, #8B7355 50%, #6B5B4F 75%, #1a1a1a 100%);
          background-attachment: fixed;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          position: relative;
          overflow-x: hidden;
        }

        .about-container::before {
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

        .hero-section {
          padding: 4rem 0 2rem;
          text-align: center;
          position: relative;
          overflow: hidden;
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

        .hero-title {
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
        }

        @keyframes shimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .hero-subtitle {
          font-size: 1.3rem;
          color: #B8A082;
          margin-bottom: 2rem;
          line-height: 1.6;
          font-weight: 300;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }

        .hero-description {
          font-size: 1.1rem;
          color: #D4C4A8;
          max-width: 700px;
          margin: 0 auto;
          line-height: 1.8;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .content-wrapper {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
          position: relative;
          z-index: 2;
        }

        .tabs-container {
          display: flex;
          justify-content: center;
          margin: 3rem 0;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .tab-button {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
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

        .tab-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(245, 245, 220, 0.1), transparent);
          transition: left 0.6s ease;
        }

        .tab-button:hover::before {
          left: 100%;
        }

        .tab-button.active {
          background: linear-gradient(135deg, #8B7355, #6B5B4F, #4A4A4A);
          color: #F5F5DC;
          border-color: #B8A082;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(139, 115, 85, 0.4);
        }

        .tab-button:hover:not(.active) {
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.3), rgba(107, 91, 79, 0.4));
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
          border-color: rgba(212, 196, 168, 0.5);
        }

        .tab-content {
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.9), rgba(44, 44, 44, 0.95));
          backdrop-filter: blur(15px);
          border-radius: 24px;
          padding: 3rem;
          margin-bottom: 4rem;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(139, 115, 85, 0.2);
          animation: slideInContent 0.6s ease;
          position: relative;
          overflow: hidden;
        }

        .tab-content::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(139, 115, 85, 0.5), transparent);
          opacity: 0.8;
        }

        .section-title {
          font-size: 2.2rem;
          font-weight: 700;
          color: #F5F5DC;
          text-align: center;
          margin-bottom: 2rem;
          position: relative;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
        }

        .section-title::after {
          content: '';
          position: absolute;
          bottom: -8px;
          left: 50%;
          transform: translateX(-50%);
          width: 60px;
          height: 3px;
          background: linear-gradient(135deg, #8B7355, #B8A082, #D4C4A8);
          border-radius: 2px;
          box-shadow: 0 2px 8px rgba(139, 115, 85, 0.3);
        }

        .story-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: center;
          margin-bottom: 3rem;
        }

        .story-text {
          font-size: 1.1rem;
          line-height: 1.8;
          color: #D4C4A8;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .story-text p {
          margin-bottom: 1.5rem;
        }

        .story-highlight {
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
          color: #F5F5DC;
          padding: 2rem;
          border-radius: 16px;
          text-align: center;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
          position: relative;
          overflow: hidden;
        }

        .story-highlight::before {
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

        .highlight-number {
          font-size: 3rem;
          font-weight: 900;
          margin-bottom: 0.5rem;
          display: block;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
          position: relative;
          z-index: 2;
        }

        .highlight-text {
          font-size: 1.2rem;
          font-weight: 600;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
          position: relative;
          z-index: 2;
        }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
        }

        .value-card {
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.8), rgba(44, 44, 44, 0.9));
          padding: 2.5rem 2rem;
          border-radius: 20px;
          text-align: center;
          transition: all 0.4s ease;
          border: 1px solid rgba(139, 115, 85, 0.2);
          position: relative;
          overflow: hidden;
          backdrop-filter: blur(10px);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        }

        .value-card::before {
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

        .value-card:hover::before {
          transform: scaleX(1);
        }

        .value-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
          border-color: rgba(139, 115, 85, 0.4);
        }

        .value-icon {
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

        .value-card:hover .value-icon {
          transform: scale(1.1) rotate(5deg);
          box-shadow: 0 6px 24px rgba(139, 115, 85, 0.4);
        }

        .value-title {
          font-size: 1.4rem;
          font-weight: 700;
          color: #F5F5DC;
          margin-bottom: 1rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .value-description {
          color: #D4C4A8;
          line-height: 1.6;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .section-description {
          text-align: center;
          font-size: 1.1rem;
          color: #B8A082;
          margin-bottom: 3rem;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.6;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .timeline {
          position: relative;
          max-width: 800px;
          margin: 2rem auto;
        }

        .timeline::before {
          content: '';
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          width: 4px;
          height: 100%;
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
          border-radius: 2px;
          box-shadow: 0 0 20px rgba(139, 115, 85, 0.3);
        }

        .milestone {
          display: flex;
          align-items: center;
          margin-bottom: 3rem;
          position: relative;
        }

        .milestone:nth-child(odd) {
          flex-direction: row;
        }

        .milestone:nth-child(even) {
          flex-direction: row-reverse;
        }

        .milestone-content {
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.9), rgba(44, 44, 44, 0.95));
          padding: 2rem;
          border-radius: 16px;
          width: 45%;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
          transition: all 0.3s ease;
          border: 1px solid rgba(139, 115, 85, 0.2);
          backdrop-filter: blur(10px);
        }

        .milestone-content:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
          border-color: rgba(139, 115, 85, 0.4);
        }

        .milestone-year {
          font-size: 1.5rem;
          font-weight: 900;
          color: #8B7355;
          margin-bottom: 0.5rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .milestone-event {
          color: #D4C4A8;
          font-size: 1.1rem;
          line-height: 1.5;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .milestone-dot {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          width: 20px;
          height: 20px;
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
          border-radius: 50%;
          border: 4px solid rgba(68, 68, 68, 0.9);
          z-index: 1;
          box-shadow: 0 0 20px rgba(139, 115, 85, 0.3);
        }

        .week-journey-section {
          margin-top: 4rem;
          padding-top: 3rem;
          border-top: 2px solid rgba(139, 115, 85, 0.3);
        }

        .week-journey-title {
          font-size: 2rem;
          font-weight: 700;
          color: #F5F5DC;
          text-align: center;
          margin-bottom: 1rem;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
        }

        .week-journey-subtitle {
          text-align: center;
          font-size: 1.2rem;
          color: #B8A082;
          margin-bottom: 3rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .week-journey-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
        }

        .week-card {
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.8), rgba(44, 44, 44, 0.9));
          padding: 2rem;
          border-radius: 20px;
          border: 1px solid rgba(139, 115, 85, 0.2);
          transition: all 0.4s ease;
          position: relative;
          overflow: hidden;
          backdrop-filter: blur(10px);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        }

        .week-card::before {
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

        .week-card:hover::before {
          transform: scaleX(1);
        }

        .week-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
          border-color: rgba(139, 115, 85, 0.4);
        }

        .week-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .week-icon {
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
          color: #F5F5DC;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
          transition: all 0.3s ease;
        }

        .week-card:hover .week-icon {
          transform: scale(1.1);
          box-shadow: 0 6px 24px rgba(139, 115, 85, 0.4);
        }

        .week-info h4 {
          font-size: 1.2rem;
          font-weight: 700;
          color: #8B7355;
          margin-bottom: 0.25rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .week-info .week-date {
          font-size: 0.9rem;
          color: #B8A082;
          font-weight: 500;
        }

        .week-title {
          font-size: 1.3rem;
          font-weight: 700;
          color: #F5F5DC;
          margin-bottom: 1rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .week-description {
          color: #D4C4A8;
          line-height: 1.6;
          font-size: 0.95rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
          margin: 3rem 0;
        }

        .stat-card {
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.2), rgba(107, 91, 79, 0.15));
          padding: 2.5rem 1.5rem;
          border-radius: 20px;
          text-align: center;
          border: 1px solid rgba(139, 115, 85, 0.3);
          transition: all 0.4s ease;
          backdrop-filter: blur(10px);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        }

        .stat-card:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow: 0 20px 40px rgba(139, 115, 85, 0.3);
          border-color: rgba(139, 115, 85, 0.5);
        }

        .stat-number {
          font-size: 3rem;
          font-weight: 900;
          margin-bottom: 0.5rem;
          display: block;
          background: linear-gradient(135deg, #F5F5DC, #D4C4A8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }

        .stat-label {
          font-size: 1.1rem;
          font-weight: 600;
          color: #B8A082;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
        }

        .team-card {
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.8), rgba(44, 44, 44, 0.9));
          padding: 2.5rem 2rem;
          border-radius: 20px;
          text-align: center;
          transition: all 0.4s ease;
          border: 1px solid rgba(139, 115, 85, 0.2);
          position: relative;
          overflow: hidden;
          backdrop-filter: blur(10px);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        }

        .team-card::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(45deg, transparent, rgba(139, 115, 85, 0.05), transparent);
          transform: rotate(45deg);
          transition: all 0.6s ease;
          opacity: 0;
        }

        .team-card:hover::before {
          opacity: 1;
          transform: rotate(45deg) translate(50%, 50%);
        }

        .team-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.4);
          border-color: rgba(139, 115, 85, 0.4);
        }

        .team-avatar {
          width: 120px;
          height: 120px;
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          color: #F5F5DC;
          font-size: 2.5rem;
          font-weight: bold;
          transition: all 0.3s ease;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
        }

        .team-card:hover .team-avatar {
          transform: scale(1.1);
          box-shadow: 0 6px 24px rgba(139, 115, 85, 0.4);
        }

        .team-name {
          font-size: 1.5rem;
          font-weight: 700;
          color: #F5F5DC;
          margin-bottom: 0.5rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .team-role {
          font-size: 1.1rem;
          font-weight: 600;
          color: #B8A082;
          margin-bottom: 1rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .team-description {
          color: #D4C4A8;
          line-height: 1.6;
          font-size: 0.95rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .cta-section {
          background: linear-gradient(135deg, rgba(107, 91, 79, 0.2), rgba(68, 68, 68, 0.3));
          padding: 4rem 2rem;
          border-radius: 24px;
          text-align: center;
          margin: 4rem 0;
          backdrop-filter: blur(15px);
          border: 1px solid rgba(139, 115, 85, 0.3);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
          position: relative;
          overflow: hidden;
        }

        .cta-section::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(139, 115, 85, 0.1) 90deg, transparent 180deg);
          animation: rotate 20s linear infinite;
          pointer-events: none;
        }

        .cta-title {
          font-size: 2.5rem;
          font-weight: 800;
          color: #F5F5DC;
          margin-bottom: 1rem;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
          position: relative;
          z-index: 2;
        }

        .cta-text {
          font-size: 1.2rem;
          color: #D4C4A8;
          margin-bottom: 2rem;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.6;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
          position: relative;
          z-index: 2;
        }

        .cta-button {
          background: linear-gradient(135deg, #6B5B4F, #8B7355);
          color: #F5F5DC;
          padding: 1.25rem 3rem;
          border: none;
          border-radius: 50px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          position: relative;
          overflow: hidden;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
          z-index: 2;
        }

        .cta-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(245, 245, 220, 0.2), transparent);
          transition: left 0.6s ease;
        }

        .cta-button:hover::before {
          left: 100%;
        }

        .cta-button:hover {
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

        @keyframes slideInContent {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }
          
          .hero-subtitle {
            font-size: 1.2rem;
          }
          
          .tab-content {
            padding: 2rem;
          }
          
          .story-content {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          
          .values-grid {
            grid-template-columns: 1fr;
          }
          
          .timeline::before {
            left: 30px;
          }
          
          .milestone {
            flex-direction: row !important;
            padding-left: 60px;
          }
          
          .milestone-content {
            width: 100%;
          }
          
          .milestone-dot {
            left: 30px;
          }
          
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .team-grid {
            grid-template-columns: 1fr;
          }

          .week-journey-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 2rem;
          }
          
          .tab-content {
            padding: 1.5rem;
          }
          
          .stats-grid {
            grid-template-columns: 1fr;
          }
          
          .tabs-container {
            flex-direction: column;
            align-items: center;
          }
          
          .tab-button {
            width: 200px;
          }
        }
      `}</style>

      <div className="about-container">
        <div className="hero-section">
          <div className="hero-content">
            <div className="breadcrumb">
              <Home size={16} />
              <a href="#" onClick={(e) => e.preventDefault()}>Home</a>
              <ChevronRight size={16} />
              <span>About Us</span>
            </div>
            <h1 className="hero-title">About FurniCraft</h1>
            <p className="hero-subtitle">Crafting Dreams Into Reality Since 1985</p>
            <p className="hero-description">
              We believe every piece of furniture tells a story. For four decades, we've been creating 
              handcrafted furniture that becomes part of your family's legacy, combining traditional 
              craftsmanship with modern design sensibilities.
            </p>
          </div>
        </div>

        <div className="content-wrapper">
          <div className="tabs-container">
            <button 
              className={`tab-button ${activeTab === 'story' ? 'active' : ''}`}
              onClick={() => setActiveTab('story')}
            >
              Our Story
            </button>
            <button 
              className={`tab-button ${activeTab === 'values' ? 'active' : ''}`}
              onClick={() => setActiveTab('values')}
            >
              Our Values
            </button>
            <button 
              className={`tab-button ${activeTab === 'journey' ? 'active' : ''}`}
              onClick={() => setActiveTab('journey')}
            >
              Our Journey
            </button>
            <button 
              className={`tab-button ${activeTab === 'team' ? 'active' : ''}`}
              onClick={() => setActiveTab('team')}
            >
              Our Team
            </button>
          </div>

          {activeTab === 'story' && (
            <div className="tab-content">
              <h2 className="section-title">Our Story</h2>
              <div className="story-content">
                <div className="story-text">
                  <p>
                    Founded in 1985 by master craftsman Michael Chen, FurniCraft began as a small 
                    workshop with a simple yet ambitious vision: to create furniture that would be 
                    treasured for generations. What started with just a few hand tools and an 
                    unwavering commitment to quality has grown into one of the most respected names 
                    in custom furniture design.
                  </p>
                  <p>
                    Every piece that leaves our workshop carries the essence of traditional 
                    craftsmanship enhanced by modern techniques. We source the finest materials 
                    from sustainable forests, ensuring that our beautiful creations don't come 
                    at the expense of our environment.
                  </p>
                  <p>
                    Today, FurniCraft stands as a testament to the power of passion, dedication, 
                    and the timeless appeal of handcrafted furniture. We're not just making 
                    furniture; we're creating heirlooms that will tell your family's story for 
                    years to come.
                  </p>
                </div>
                <div className="story-highlight">
                  <span className="highlight-number">40+</span>
                  <span className="highlight-text">Years of Masterful Craftsmanship</span>
                </div>
              </div>
              
              <div className="stats-grid">
                {stats.map((stat, index) => (
                  <div key={index} className="stat-card">
                    <span className="stat-number">{stat.number}</span>
                    <span className="stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'values' && (
            <div className="tab-content">
              <h2 className="section-title">Our Core Values</h2>
              <p className="section-description">
                These fundamental principles guide everything we do, from the selection of our materials 
                to the final polish on every piece we create.
              </p>
              <div className="values-grid">
                {values.map((value, index) => {
                  const Icon = value.icon;
                  return (
                    <div key={index} className="value-card">
                      <div className="value-icon">
                        <Icon size={32} />
                      </div>
                      <h3 className="value-title">{value.title}</h3>
                      <p className="value-description">{value.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'journey' && (
            <div className="tab-content">
              <h2 className="section-title">Our Journey Through Time</h2>
              <p className="section-description">
                From humble beginnings to industry leadership, here are the key milestones that have 
                shaped FurniCraft into the company we are today.
              </p>
              <div className="timeline">
                {milestones.map((milestone, index) => (
                  <div key={index} className="milestone">
                    <div className="milestone-content">
                      <div className="milestone-year">{milestone.year}</div>
                      <div className="milestone-event">{milestone.event}</div>
                    </div>
                    <div className="milestone-dot"></div>
                  </div>
                ))}
              </div>

              <div className="week-journey-section">
                <h3 className="week-journey-title">Our 7-Week Crafting Process</h3>
                <div className="week-journey-subtitle">
                  <Calendar size={20} />
                  June 15, 2025 - August 1, 2025
                </div>
                <p className="section-description">
                  Follow the meticulous journey from concept to completion. Each custom piece goes through 
                  our carefully orchestrated 7-week process, ensuring every detail meets our exacting standards.
                </p>
                
                <div className="week-journey-grid">
                  {weekJourney.map((week, index) => {
                    const Icon = week.icon;
                    return (
                      <div key={index} className="week-card">
                        <div className="week-header">
                          <div className="week-icon">
                            <Icon size={24} />
                          </div>
                          <div className="week-info">
                            <h4>{week.week}</h4>
                            <div className="week-date">{week.date}</div>
                          </div>
                        </div>
                        <h3 className="week-title">{week.title}</h3>
                        <p className="week-description">{week.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'team' && (
            <div className="tab-content">
              <h2 className="section-title">Meet Our Team</h2>
              <p className="section-description">
                Behind every beautiful piece of furniture is a dedicated team of artisans, designers, 
                and craftspeople who bring passion and expertise to their work every day.
              </p>
              <div className="team-grid">
                {team.map((member, index) => (
                  <div key={index} className="team-card">
                    <div className="team-avatar">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <h3 className="team-name">{member.name}</h3>
                    <p className="team-role">{member.role}</p>
                    <p className="team-description">{member.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="cta-section">
            <h2 className="cta-title">Ready to Create Your Perfect Space?</h2>
            <p className="cta-text">
              Let's work together to bring your furniture dreams to life. Our team is ready to 
              help you create something truly extraordinary.
            </p>
            <button className="cta-button">
              <Sparkles size={20} />
              Start Your Project Today
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutUs;