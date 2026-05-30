import React, { useState } from 'react';
import { UserPlus, Star, Trash2, PhoneCall, ShieldAlert } from 'lucide-react';

const Contacts = () => {
  const [contacts, setContacts] = useState([
    { id: 1, name: 'Mom', phone: '+1 (555) 123-4567', relation: 'Family', isPriority: true },
    { id: 2, name: 'Alex Roommate', phone: '+1 (555) 987-6543', relation: 'Friend', isPriority: false },
    { id: 3, name: 'Campus Security', phone: '+1 (555) 000-0000', relation: 'Authority', isPriority: true },
  ]);

  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '4rem' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Emergency Contacts</h1>
          <p style={{ color: 'var(--text-secondary)' }}>These people will be notified instantly when SOS is triggered.</p>
        </div>
        <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <UserPlus size={18} />
          <span>Add New</span>
        </button>
      </div>

      <div className="glass-panel" style={{ borderRadius: '24px', overflow: 'hidden' }}>
        {contacts.map((contact, index) => (
          <div 
            key={contact.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '1.5rem 2rem',
              borderBottom: index !== contacts.length - 1 ? '1px solid var(--border-color)' : 'none',
              background: 'rgba(255,255,255,0.02)',
              transition: 'background 0.2s',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: contact.isPriority ? 'rgba(255,42,95,0.1)' : 'var(--bg-card-hover)',
                color: contact.isPriority ? 'var(--accent-primary)' : 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 600,
                fontSize: '1.2rem'
              }}>
                {contact.name.charAt(0)}
              </div>
              
              <div>
                <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {contact.name}
                  {contact.isPriority && <Star size={16} fill="var(--accent-primary)" color="var(--accent-primary)" />}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.2rem' }}>
                  <span>{contact.relation}</span> • <span>{contact.phone}</span>
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button style={{
                width: '40px', height: '40px', borderRadius: '50%',
                background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <PhoneCall size={18} />
              </button>
              <button style={{
                width: '40px', height: '40px', borderRadius: '50%',
                background: 'var(--bg-card)', color: 'var(--text-secondary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '1px solid var(--border-color)'
              }}>
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Local Authorities Card */}
      <h2 style={{ fontSize: '1.5rem', marginTop: '3rem', marginBottom: '1.5rem' }}>Local Authorities</h2>
      <div className="glass-panel" style={{ padding: '2rem', borderRadius: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'linear-gradient(135deg, rgba(20,20,23,0.8) 0%, rgba(20,20,23,0.4) 100%)', borderLeft: '4px solid #3b82f6' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ShieldAlert size={32} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>Police Department (Local)</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Immediate response • Current City</p>
          </div>
        </div>
        <button className="btn-primary" style={{ background: '#3b82f6', boxShadow: '0 4px 20px rgba(59, 130, 246, 0.4)' }}>
          Call 911
        </button>
      </div>

    </div>
  );
};

export default Contacts;
