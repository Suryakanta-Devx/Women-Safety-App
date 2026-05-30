import React, { useState } from 'react';
import { AlertTriangle, MapPin, Video, PhoneCall } from 'lucide-react';

const Home = () => {
  const [sosActive, setSosActive] = useState(false);

  const handleSOS = () => {
    setSosActive(true);
    // Vibrate device if supported
    if ("vibrate" in navigator) {
      navigator.vibrate([200, 100, 200, 100, 200]);
    }
    setTimeout(() => {
      alert("EMERGENCY PROTOCOL ACTIVATED! Alerting contacts and sharing location...");
      setSosActive(false);
    }, 1000);
  };

  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '4rem' }}>
      
      {/* Hero Section */}
      <section style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center',
        textAlign: 'center',
        padding: '3rem 0 5rem 0'
      }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: 'rgba(255, 42, 95, 0.1)',
          border: '1px solid rgba(255, 42, 95, 0.2)',
          padding: '0.4rem 1rem',
          borderRadius: '99px',
          color: 'var(--accent-primary)',
          fontSize: '0.85rem',
          fontWeight: 600,
          marginBottom: '2rem'
        }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-primary)', display: 'inline-block' }}></span>
          Your Safety, First Priority
        </div>
        
        <h1 style={{ 
          fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', 
          lineHeight: 1.1,
          marginBottom: '1rem'
        }}>
          Never Walk <br />
          <span className="text-gradient">Alone Again.</span>
        </h1>
        
        <p style={{ 
          color: 'var(--text-secondary)', 
          fontSize: '1.1rem',
          maxWidth: '500px',
          marginBottom: '4rem'
        }}>
          Instant emergency alerts, real-time location tracking, and smart safety tools right in your pocket.
        </p>

        {/* SOS Button */}
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          {/* Pulsing rings */}
          <div style={{
            position: 'absolute',
            width: '200px',
            height: '200px',
            borderRadius: '50%',
            background: 'rgba(255, 42, 95, 0.2)',
            animation: 'pulseGlow 2s infinite',
            zIndex: 0
          }} />
          <div style={{
            position: 'absolute',
            width: '240px',
            height: '240px',
            borderRadius: '50%',
            border: '1px solid rgba(255, 42, 95, 0.3)',
            animation: 'pulseGlow 2s infinite',
            animationDelay: '1s',
            zIndex: 0
          }} />

          <button 
            onClick={handleSOS}
            style={{
              position: 'relative',
              width: '160px',
              height: '160px',
              borderRadius: '50%',
              background: sosActive ? '#cc1b45' : 'var(--accent-primary)',
              color: 'white',
              border: 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              boxShadow: '0 10px 40px var(--accent-primary-glow), inset 0 2px 0 rgba(255,255,255,0.4)',
              cursor: 'pointer',
              zIndex: 10,
              transition: 'transform 0.1s, background 0.3s',
              transform: sosActive ? 'scale(0.95)' : 'scale(1)',
            }}
          >
            <AlertTriangle size={48} strokeWidth={2.5} />
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, letterSpacing: '2px' }}>SOS</span>
          </button>
        </div>
      </section>

      {/* Quick Actions Grid */}
      <section>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Quick Actions</h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '1.5rem' 
        }}>
          
          <div className="glass-panel" style={{ padding: '2rem', borderRadius: '20px', cursor: 'pointer', transition: 'transform 0.3s', ":hover": { transform: 'translateY(-5px)' }}}>
            <div style={{ background: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', padding: '1rem', borderRadius: '14px', display: 'inline-block', marginBottom: '1.5rem' }}>
              <MapPin size={28} />
            </div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Share Location</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Instantly share your live tracking with trusted contacts.</p>
          </div>

          <div className="glass-panel" style={{ padding: '2rem', borderRadius: '20px', cursor: 'pointer' }}>
            <div style={{ background: 'rgba(168, 85, 247, 0.1)', color: '#a855f7', padding: '1rem', borderRadius: '14px', display: 'inline-block', marginBottom: '1.5rem' }}>
              <PhoneCall size={28} />
            </div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Fake Call</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Trigger a realistic incoming call to escape awkward situations.</p>
          </div>

          <div className="glass-panel" style={{ padding: '2rem', borderRadius: '20px', cursor: 'pointer' }}>
            <div style={{ background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', padding: '1rem', borderRadius: '14px', display: 'inline-block', marginBottom: '1.5rem' }}>
              <Video size={28} />
            </div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Auto Record</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Start secretly recording audio and video straight to cloud.</p>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Home;
