import React, { useState } from 'react';
import Button from './components/Button/Button';
import Card from './components/Card/Card';
import Modal from './components/Modal/Modal';
import './index.css';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Cards ko expand/collapse karne ke liye states
  const [expandedCard, setExpandedCard] = useState(null); // 'architecture', 'state', ya null

  const toggleCardDetails = (cardName) => {
    setExpandedCard(prev => (prev === cardName ? null : cardName));
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Custom Component Library</h1>
        <p>Phase 3: Styling & Component Architecture</p>
      </header>

      <main className="component-showcase">
        {/* --- BUTTONS SECTION --- */}
        <section className="showcase-section">
          <h2>1. Reusable Buttons</h2>
          <div className="button-group">
            <Button variant="primary" size="md" onClick={() => alert('Primary Clicked!')}>
              Primary Button
            </Button>
            <Button variant="secondary" size="md" onClick={() => alert('Secondary Clicked!')}>
              Secondary Button
            </Button>
            <Button variant="danger" size="lg" onClick={() => alert('Danger Clicked!')}>
              Large Danger Action
            </Button>
          </div>
        </section>

        {/* --- CARDS SECTION --- */}
        <section className="showcase-section">
          <h2>2. Flexible Cards</h2>
          <div className="card-grid">
            
            {/* Card 1: React Architecture */}
            <Card 
              title="React Architecture" 
              subtitle="Modular UI Components"
              footer={
                <Button 
                  variant={expandedCard === 'architecture' ? 'secondary' : 'primary'} 
                  size="sm" 
                  onClick={() => toggleCardDetails('architecture')}
                >
                  {expandedCard === 'architecture' ? 'Close Details' : 'Read More'}
                </Button>
              }
            >
              <p>Building reusable components ensures strict adherence to the DRY principle and makes our software scalable.</p>
              
              {/* Expandable Smooth Details Panel */}
              <div className={`card-details-panel ${expandedCard === 'architecture' ? 'open' : ''}`}>
                <div className="details-content">
                  <h4>Key Architectural Guidelines:</h4>
                  <ul>
                    <li><strong>Single Responsibility:</strong> Each component solves one isolated UI problem.</li>
                    <li><strong>Configurable Interfaces:</strong> Behavior is controlled entirely through structural props.</li>
                    <li><strong>Scalability:</strong> Code redundancy is reduced by 60% using atomic systems.</li>
                  </ul>
                </div>
              </div>
            </Card>

            {/* Card 2: State Management */}
            <Card 
              title="State Management" 
              subtitle="Prop Scope & Context"
              footer={
                <Button 
                  variant={expandedCard === 'state' ? 'secondary' : 'primary'} 
                  size="sm" 
                  onClick={() => toggleCardDetails('state')}
                >
                  {expandedCard === 'state' ? 'Close Details' : 'Explore'}
                </Button>
              }
            >
              <p>Using encapsulation allows presentational components to remain clean and focused strictly on the layout view.</p>
              
              {/* Expandable Smooth Details Panel */}
              <div className={`card-details-panel ${expandedCard === 'state' ? 'open' : ''}`}>
                <div className="details-content">
                  <h4>Global State Breakdown:</h4>
                  <ul>
                    <li><strong>Prop Drilling Fix:</strong> Context API routes data without intermediate layers.</li>
                    <li><strong>Performance:</strong> Fine-grained state scoping prevents unnecessary tree re-renders.</li>
                    <li><strong>Predictability:</strong> Unidirectional state modification paths keep code debugging easy.</li>
                  </ul>
                </div>
              </div>
            </Card>

          </div>
        </section>

        {/* --- MODAL SECTION --- */}
        <section className="showcase-section">
          <h2>3. Interactive Modal</h2>
          <Button variant="primary" size="md" onClick={() => setIsModalOpen(true)}>
            Open System Modal
          </Button>

          <Modal 
            isOpen={isModalOpen} 
            onClose={() => setIsModalOpen(false)} 
            title="System Notification"
          >
            <p>This modal is a fully encapsulated reusable component. It uses the <code>children</code> prop to render dynamic structural data safely.</p>
            <div style={{ marginTop: '15px', textHeight: 'right' }}>
              <Button variant="secondary" size="sm" onClick={() => setIsModalOpen(false)}>
                Close Window
              </Button>
            </div>
          </Modal>
        </section>
      </main>
    </div>
  );
}