import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Shield, Home, Phone, BookOpen, Settings, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/', icon: <Home size={20} /> },
    { name: 'Contacts', path: '/contacts', icon: <Phone size={20} /> },
    { name: 'Tools', path: '/tools', icon: <Settings size={20} /> },
    { name: 'Resources', path: '/resources', icon: <BookOpen size={20} /> },
  ];

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      padding: '1rem 0',
      transition: 'all 0.3s ease',
      background: scrolled ? 'var(--glass-bg)' : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--glass-border)' : '1px solid transparent'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            background: 'var(--accent-primary)',
            padding: '0.5rem',
            borderRadius: '12px',
            boxShadow: '0 0 15px var(--accent-primary-glow)'
          }}>
            <Shield color="white" size={24} />
          </div>
          <span style={{ 
            fontFamily: 'var(--font-display)', 
            fontSize: '1.5rem', 
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: 'white'
          }}>
            Aura<span style={{ color: 'var(--accent-primary)' }}>Safe</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'none', gap: '2rem' }} className="desktop-nav">
          <style dangerouslySetInnerHTML={{__html: `
            @media (min-width: 768px) {
              .desktop-nav { display: flex !important; align-items: center; }
              .mobile-toggle { display: none !important; }
            }
          `}} />
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: isActive ? 'white' : 'var(--text-secondary)',
                fontWeight: isActive ? 600 : 500,
                padding: '0.5rem',
                position: 'relative',
              })}
            >
              {({ isActive }) => (
                <>
                  <span style={{ 
                    color: isActive ? 'var(--accent-primary)' : 'inherit',
                    transition: 'color 0.3s ease'
                  }}>
                    {link.icon}
                  </span>
                  <span>{link.name}</span>
                  {isActive && (
                    <div style={{
                      position: 'absolute',
                      bottom: '-4px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: '4px',
                      height: '4px',
                      borderRadius: '50%',
                      background: 'var(--accent-primary)',
                      boxShadow: '0 0 8px var(--accent-primary)'
                    }} />
                  )}
                </>
              )}
            </NavLink>
          ))}
          <button className="btn-primary" style={{ padding: '0.5rem 1.2rem', fontSize: '0.9rem' }}>
            Emergency Setup
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="mobile-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{ color: 'white', padding: '0.5rem' }}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: 'var(--bg-card)',
          borderBottom: '1px solid var(--border-color)',
          padding: '1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
        }}>
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                color: isActive ? 'white' : 'var(--text-secondary)',
                fontWeight: isActive ? 600 : 500,
                padding: '1rem',
                background: isActive ? 'rgba(255,42,95,0.1)' : 'transparent',
                borderRadius: '8px',
                borderLeft: isActive ? '3px solid var(--accent-primary)' : '3px solid transparent'
              })}
            >
              <span style={{ color: 'var(--accent-primary)' }}>{link.icon}</span>
              <span>{link.name}</span>
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
