// Modal.js
// Custom modal component matching the design theme

import { useEffect } from 'react';

export const Modal = ({ isOpen, onClose, title, message, type = 'info' }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const getTypeStyles = () => {
    switch (type) {
      case 'error':
        return {
          icon: '⚠️',
          iconBg: 'rgba(255, 77, 77, 0.2)',
          borderColor: 'rgba(255, 77, 77, 0.4)',
          titleColor: 'rgba(255, 255, 255, 0.95)'
        };
      case 'success':
        return {
          icon: '✓',
          iconBg: 'rgba(77, 255, 140, 0.2)',
          borderColor: 'rgba(77, 255, 140, 0.4)',
          titleColor: 'rgba(255, 255, 255, 0.95)'
        };
      default:
        return {
          icon: 'ℹ️',
          iconBg: 'rgba(188, 125, 255, 0.2)',
          borderColor: 'rgba(188, 125, 255, 0.4)',
          titleColor: 'rgba(255, 255, 255, 0.95)'
        };
    }
  };

  const typeStyles = getTypeStyles();

  const formatMessage = (text) => {
    if (!text) return '';
    const lines = text.split('\n');
    return lines.map((line, index) => {
      const trimmedLine = line.trim();
      const isHeading = trimmedLine && !trimmedLine.startsWith('•') && trimmedLine.includes(':') && index === 0;
      const isListItem = trimmedLine.startsWith('•');
      
      return (
        <div 
          key={index} 
          style={{ 
            marginBottom: index < lines.length - 1 ? (isHeading ? '16px' : '10px') : '0',
            marginTop: isHeading ? '0' : undefined,
            fontWeight: isHeading ? '600' : '400',
            fontSize: isHeading ? '15px' : '14px',
            color: isHeading ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.88)',
            paddingLeft: isListItem ? '4px' : '0',
            display: trimmedLine ? 'block' : 'none'
          }}
        >
          {trimmedLine || '\u00A0'}
        </div>
      );
    });
  };

  return (
    <>
      {/* Backdrop */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(19, 16, 24, 0.85)',
          backdropFilter: 'blur(4px)',
          zIndex: 9998,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'fadeIn 0.2s ease'
        }}
        onClick={onClose}
      >
        {/* Modal */}
        <div
          style={{
            backgroundColor: 'rgba(26, 13, 58, 0.98)',
            border: `1px solid ${typeStyles.borderColor}`,
            borderRadius: '12px',
            padding: '0',
            maxWidth: '500px',
            width: '90%',
            maxHeight: '80vh',
            boxShadow: '0 8px 32px rgba(19, 16, 24, 0.8), 0 0 24px rgba(188, 125, 255, 0.2)',
            backdropFilter: 'blur(20px)',
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            animation: 'slideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            transform: 'translateY(0)'
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div
            style={{
              padding: '20px 24px',
              borderBottom: `1px solid rgba(188, 125, 255, 0.15)`,
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              backgroundColor: 'rgba(67, 11, 138, 0.2)'
            }}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                backgroundColor: typeStyles.iconBg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                flexShrink: 0
              }}
            >
              {typeStyles.icon}
            </div>
            <div style={{ flex: 1 }}>
              <h3
                style={{
                  margin: '0',
                  fontSize: '16px',
                  fontWeight: '600',
                  color: typeStyles.titleColor,
                  letterSpacing: '0.2px',
                  lineHeight: '1.4'
                }}
              >
                {title}
              </h3>
            </div>
            <button
              onClick={onClose}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'rgba(255, 255, 255, 0.7)',
                fontSize: '24px',
                cursor: 'pointer',
                padding: '4px 8px',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.15s ease',
                lineHeight: '1',
                width: '32px',
                height: '32px'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = 'rgba(188, 125, 255, 0.2)';
                e.target.style.color = 'rgba(255, 255, 255, 0.95)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = 'rgba(255, 255, 255, 0.7)';
              }}
              aria-label="Close modal"
            >
              ×
            </button>
          </div>

          {/* Body */}
          <div
            style={{
              padding: '24px',
              overflowY: 'auto',
              flex: 1
            }}
          >
            <div
              style={{
                fontSize: '14px',
                lineHeight: '1.7',
                color: 'rgba(255, 255, 255, 0.88)',
                fontFamily: 'ui-sans-serif, system-ui, sans-serif',
                whiteSpace: 'pre-line',
                wordBreak: 'break-word',
                letterSpacing: '0.1px'
              }}
            >
              {formatMessage(message)}
            </div>
          </div>
        </div>
      </div>

    </>
  );
};
