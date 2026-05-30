import React from 'react';
import { BookOpen, Scale, AlertOctagon, Heart, ChevronRight } from 'lucide-react';

const Resources = () => {
  const articles = [
    { title: 'Basic Self-Defense Moves Every Woman Should Know', icon: <AlertOctagon size={24} color="#f59e0b" />, category: 'Physical Safety' },
    { title: 'Understanding Your Legal Rights in Harassment Cases', icon: <Scale size={24} color="#3b82f6" />, category: 'Legal Rights' },
    { title: 'De-escalation Techniques for Aggressive Situations', icon: <BookOpen size={24} color="#10b981" />, category: 'Psychology' },
    { title: 'Building a Strong Support Network', icon: <Heart size={24} color="#ec4899" />, category: 'Mental Health' },
  ];

  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '4rem' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Knowledge is Power</h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>Equip yourself with the right information, legal awareness, and self-defense strategies to feel confident anywhere.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        
        {/* Featured Card */}
        <div style={{ 
          gridColumn: '1 / -1', 
          background: 'linear-gradient(135deg, rgba(255,42,95,0.2) 0%, rgba(20,20,23,0.8) 100%)',
          borderRadius: '24px',
          padding: '3rem',
          border: '1px solid var(--border-color)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ position: 'absolute', right: '-5%', bottom: '-20%', opacity: 0.1 }}>
            <Scale size={300} />
          </div>
          <span style={{ 
            background: 'var(--accent-primary)', 
            color: 'white', 
            padding: '0.2rem 1rem', 
            borderRadius: '99px', 
            fontSize: '0.8rem', 
            fontWeight: 700, 
            marginBottom: '1rem',
            letterSpacing: '1px',
            textTransform: 'uppercase'
          }}>
            Must Read
          </span>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem', maxWidth: '600px' }}>What to Do If You Feel You Are Being Followed</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '500px' }}>A comprehensive guide on situational awareness, route tracing, and immediate actions to take when you suspect someone is trailing you.</p>
          <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'transparent' }}>
            Read Full Guide <ChevronRight size={18} />
          </button>
        </div>

        {/* Article List */}
        {articles.map((article, i) => (
          <div key={i} className="glass-panel" style={{ 
            padding: '2rem', 
            borderRadius: '24px', 
            cursor: 'pointer', 
            transition: 'all 0.3s',
            ":hover": { borderColor: 'rgba(255,255,255,0.2)', transform: 'translateY(-5px)' }
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
              <div style={{ background: 'var(--bg-card-hover)', padding: '1rem', borderRadius: '16px' }}>
                {article.icon}
              </div>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.05)', padding: '0.3rem 0.8rem', borderRadius: '99px' }}>
                {article.category}
              </span>
            </div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', lineHeight: 1.4 }}>{article.title}</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-primary)', fontSize: '0.9rem', fontWeight: 500 }}>
              Read more <ChevronRight size={16} />
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Resources;
