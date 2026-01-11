// draggableNode.js

import { useRef } from 'react';

export const DraggableNode = ({ type, label }) => {
    const nodeRef = useRef(null);
    
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };

    const handleTouchStart = (event) => {
      // Store reference to the element
      const element = event.currentTarget;
      if (!element) return;
      
      // Visual feedback
      element.style.opacity = '0.5';
      
      // Dispatch custom event for touch drag start
      const customEvent = new CustomEvent('touchDragStart', {
        detail: { nodeType: type, element: element }
      });
      window.dispatchEvent(customEvent);
      
      // Reset opacity on touch end - use stored element reference
      const handleTouchEnd = () => {
        if (element && element.style) {
          element.style.opacity = '1';
        }
      };
      
      // Listen for touch end to reset opacity
      document.addEventListener('touchend', handleTouchEnd, { once: true });
    };
  
    return (
      <div
        className={type}
        onDragStart={(event) => {
          onDragStart(event, type);
          event.dataTransfer.effectAllowed = 'move';
          // Visual feedback during drag
          event.currentTarget.style.opacity = '0.5';
        }}
        onDragEnd={(event) => {
          event.currentTarget.style.opacity = '1';
          event.currentTarget.style.cursor = 'grab';
        }}
        onTouchStart={handleTouchStart}
        className="draggable-node"
        style={{ 
          cursor: 'grab', 
          padding: '6px 12px',
          height: '32px',
          display: 'flex', 
          alignItems: 'center',
          gap: '8px',
          borderRadius: '6px',
          backgroundColor: 'rgba(67, 11, 138, 0.4)',
          justifyContent: 'center', 
          border: '1px solid rgba(188, 125, 255, 0.3)',
          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: '0 1px 3px rgba(19, 16, 24, 0.4)',
          backdropFilter: 'blur(8px)',
          position: 'relative',
          touchAction: 'none'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(188, 125, 255, 0.25)';
          e.currentTarget.style.transform = 'translateY(-1px)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(188, 125, 255, 0.25), 0 2px 4px rgba(19, 16, 24, 0.4)';
          e.currentTarget.style.borderColor = 'rgba(188, 125, 255, 0.5)';
          e.currentTarget.style.cursor = 'grab';
          // Show drag handle on hover
          const handle = e.currentTarget.querySelector('.drag-handle');
          if (handle) handle.style.opacity = '0.8';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(67, 11, 138, 0.4)';
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 1px 3px rgba(19, 16, 24, 0.4)';
          e.currentTarget.style.borderColor = 'rgba(188, 125, 255, 0.3)';
          e.currentTarget.style.cursor = 'grab';
          // Hide drag handle when not hovering
          const handle = e.currentTarget.querySelector('.drag-handle');
          if (handle) handle.style.opacity = '0.4';
        }}
        draggable
        title={`Drag "${label}" to canvas to add node`}
        aria-label={`Draggable ${label} node. Drag to canvas to add.`}
      >
        {/* Drag handle icon - appears more visible on hover */}
        <svg 
          className="drag-handle"
          width="10" 
          height="10" 
          viewBox="0 0 10 10" 
          fill="none" 
          style={{ 
            opacity: 0.4,
            flexShrink: 0,
            transition: 'opacity 0.2s ease'
          }}
          aria-hidden="true"
        >
          <rect x="1" y="1" width="1.5" height="1.5" rx="0.5" fill="rgba(255, 255, 255, 0.8)"/>
          <rect x="4.25" y="1" width="1.5" height="1.5" rx="0.5" fill="rgba(255, 255, 255, 0.8)"/>
          <rect x="7.5" y="1" width="1.5" height="1.5" rx="0.5" fill="rgba(255, 255, 255, 0.8)"/>
          <rect x="1" y="4.25" width="1.5" height="1.5" rx="0.5" fill="rgba(255, 255, 255, 0.8)"/>
          <rect x="4.25" y="4.25" width="1.5" height="1.5" rx="0.5" fill="rgba(255, 255, 255, 0.8)"/>
          <rect x="7.5" y="4.25" width="1.5" height="1.5" rx="0.5" fill="rgba(255, 255, 255, 0.8)"/>
          <rect x="1" y="7.5" width="1.5" height="1.5" rx="0.5" fill="rgba(255, 255, 255, 0.8)"/>
          <rect x="4.25" y="7.5" width="1.5" height="1.5" rx="0.5" fill="rgba(255, 255, 255, 0.8)"/>
          <rect x="7.5" y="7.5" width="1.5" height="1.5" rx="0.5" fill="rgba(255, 255, 255, 0.8)"/>
        </svg>
        <span style={{ 
          color: 'rgba(255, 255, 255, 0.95)', 
          fontWeight: '500',
          fontSize: '14px',
          userSelect: 'none',
          whiteSpace: 'nowrap',
          letterSpacing: '0.1px'
        }}>
          {label}
        </span>
      </div>
    );
  };
