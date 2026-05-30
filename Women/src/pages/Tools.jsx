import React, { useState } from 'react';
import { Map, PhoneIncoming, Mic, Volume2, Shield } from 'lucide-react';

const Tools = () => {
  const [sirenActive, setSirenActive] = useState(false);

  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '4rem' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Safety Tools</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>Discreet utilities for everyday safety and emergency situations.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        
        {/* Fake Call Tool */}
        <div className="glass-panel" style={{ padding: '2rem', borderRadius: '24px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '-20px', right: '-20px', opacity: 0.1 }}>
            <PhoneIncoming size={120} />
          </div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <PhoneIncoming size={24} color="#a855f7" /> Fake Call
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Simulate an incoming phone call to gracefully exit uncomfortable situations.</p>
          
          <div style={{ background: 'var(--bg-card-hover)', padding: '1.5rem', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>Caller Name</span>
              <input type="text" defaultValue="Mom" style={{ background: 'transparent', border: '1px solid var(--border-color)', color: 'white', padding: '0.5rem 1rem', borderRadius: '8px', width: '120px', textAlign: 'right' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>Ring Delay</span>
              <select style={{ background: 'transparent', border: '1px solid var(--border-color)', color: 'white', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer' }}>
                <option>Now</option>
                <option>10 Seconds</option>
                <option>30 Seconds</option>
                <option>1 Minute</option>
              </select>
            </div>
            <button className="btn-primary" style={{ width: '100%', marginTop: '0.5rem', background: 'linear-gradient(45deg, #a855f7, #6366f1)', boxShadow: '0 4px 15px rgba(168, 85, 247, 0.4)' }}>
              Schedule Call
            </button>
          </div>
        </div>

        {/* Siren Tool */}
        <div className="glass-panel" style={{ padding: '2rem', borderRadius: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Volume2 size={24} color={sirenActive ? '#ff2a5f' : '#38bdf8'} /> Loud Siren
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Play a high-decibel piercing alarm to attract attention and deter threats.</p>
          </div>
          
          <button 
            onClick={() => setSirenActive(!sirenActive)}
            style={{
              padding: '2rem',
              borderRadius: '20px',
              border: sirenActive ? '2px solid var(--accent-primary)' : '2px solid transparent',
              background: sirenActive ? 'rgba(255,42,95,0.1)' : 'var(--bg-card-hover)',
              color: sirenActive ? 'var(--accent-primary)' : 'white',
              fontSize: '1.2rem',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.3s',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1rem',
              boxShadow: sirenActive ? '0 0 30px var(--accent-primary-glow)' : 'none'
            }}
          >
            <Shield size={48} />
            {sirenActive ? 'STOP SIREN' : 'ACTIVATE ALARM'}
          </button>
        </div>

      </div>
    </div>
  );
};

export default Tools;
