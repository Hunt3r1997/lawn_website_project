import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import backgroundImage from '../images/background.jpg.jpg';

const PHONE_DISPLAY = '(405) 535-7110';
const PHONE_LINK = 'tel:+14055357110';
const EMAIL = 'ampeduplawncare@gmail.com';
const EMAIL_LINK = `mailto:${EMAIL}?subject=${encodeURIComponent('Lawn Care Quote Request')}`;

function Main() {
  const [showQuote, setShowQuote] = useState(false);
  const [copied, setCopied] = useState('');

  const copyText = async (text, which) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(which);
      setTimeout(() => setCopied(''), 2000);
    } catch (error) {
      // If copying is blocked, the text is still selectable on screen
    }
  };

  const smallButton = {
    padding: '6px 14px',
    borderRadius: '5px',
    border: '1px solid #4caf50',
    backgroundColor: 'white',
    color: '#2e7d32',
    cursor: 'pointer',
    fontSize: '14px',
  };

  return (
    <main
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      <div
        className="buttons"
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '20px',
        }}
      >
        <button className="oval-button" onClick={() => setShowQuote(true)}>
          Get a Quote
        </button>
        <Link to="/co2">
          <button className="oval-button">CO2</button>
        </Link>
        <Link to="/about">
          <button className="oval-button">About</button>
        </Link>
      </div>

      {showQuote && (
        <div
          onClick={() => setShowQuote(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0,0,0,0.6)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '20px',
            boxSizing: 'border-box',
            zIndex: 10,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: 'white',
              padding: '30px',
              borderRadius: '10px',
              boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
              maxWidth: '380px',
              width: '100%',
              color: '#333',
              textAlign: 'center',
            }}
          >
            <h2 style={{ color: '#2e7d32', marginTop: 0 }}>Get a Quote</h2>
            <p style={{ fontSize: '16px', lineHeight: '1.5' }}>
              Call or email Amped Up Lawn Care for a free quote.
            </p>

            <div style={{ margin: '20px 0' }}>
              <a href={PHONE_LINK}>
                <button className="oval-button">Call</button>
              </a>
              <p style={{ margin: '10px 0 5px 0', fontSize: '18px', userSelect: 'text' }}>
                {PHONE_DISPLAY}
              </p>
              <button style={smallButton} onClick={() => copyText(PHONE_DISPLAY, 'phone')}>
                {copied === 'phone' ? 'Copied!' : 'Copy number'}
              </button>
            </div>

            <div style={{ margin: '20px 0' }}>
              <a href={EMAIL_LINK}>
                <button className="oval-button">Email</button>
              </a>
              <p style={{ margin: '10px 0 5px 0', fontSize: '16px', userSelect: 'text', wordBreak: 'break-all' }}>
                {EMAIL}
              </p>
              <button style={smallButton} onClick={() => copyText(EMAIL, 'email')}>
                {copied === 'email' ? 'Copied!' : 'Copy email'}
              </button>
            </div>

            <button style={{ ...smallButton, border: '1px solid #ccc', color: '#555' }} onClick={() => setShowQuote(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default Main;
