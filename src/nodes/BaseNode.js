// BaseNode.js
// Base abstraction for all node types

import { Handle, Position } from 'reactflow';

export const BaseNode = ({ 
  id, 
  data, 
  title, 
  handles = [],
  children,
  className = '',
  style = {},
  useVSStructure = false
}) => {
  const defaultStyle = {
    minWidth: 280,
    maxWidth: '100%',
    minHeight: 80,
    padding: '8px',
    borderRadius: '12px',
    background: 'linear-gradient(180deg, #430B8A 0%, rgba(67, 11, 138, 0.85) 100%)',
    border: 'none',
    boxShadow: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    ...style
  };

  const leftHandles = handles.filter(handle => 
    handle.position === Position.Left || (handle.position === undefined && handle.type === 'target')
  );
  const rightHandles = handles.filter(handle => 
    handle.position === Position.Right || (handle.position === undefined && handle.type === 'source')
  );

  if (useVSStructure) {
    return (
      <div className={`vsCard vsNode ${className}`} style={style}>
        {title && (
          <div className="vsNodeHeader">
            <div className="vsNodeTitle">{title}</div>
          </div>
        )}

        {children && (
          <div className="vsNodeBody">
            {children}
          </div>
        )}

        {leftHandles.map((handle, index) => (
          <Handle
            key={`input-${handle.id || handle.name || index}`}
            className="vsHandle"
            type={handle.type || 'target'}
            position={Position.Left}
            id={handle.id || `${id}-${handle.name || `input-${index}`}`}
            style={{ 
              ...(handle.style || {}),
              top: handle.style?.top || '50%',
              left: handle.style?.left || -10,
              transform: 'translateY(-50%)',
              zIndex: 10
            }}
            data-handlepos="left"
          />
        ))}

        {rightHandles.map((handle, index) => (
          <Handle
            key={`output-${handle.id || handle.name || index}`}
            className="vsHandle"
            type={handle.type || 'source'}
            position={Position.Right}
            id={handle.id || `${id}-${handle.name || `output-${index}`}`}
            style={{ 
              ...(handle.style || {}),
              top: handle.style?.top || '50%',
              right: handle.style?.right || -10,
              left: 'auto',
              transform: 'translateY(-50%)',
              zIndex: 10
            }}
            data-handlepos="right"
          />
        ))}
      </div>
    );
  }

  return (
    <div className={`base-node ${className}`} style={defaultStyle}>
      {leftHandles.map((handle, index) => {
        const topValue = handle.style?.top || '50%';
        const leftValue = handle.style?.left !== undefined ? handle.style.left : -6;
        const handleId = handle.id || `${id}-${handle.name || `input-${index}`}`;
        return (
          <Handle
            key={handleId}
            type={handle.type || 'target'}
            position={Position.Left}
            id={handleId}
            className={handle.className || ''}
            style={{ 
              ...handle.style,
              left: leftValue,
              top: topValue,
              transform: 'translateY(-50%)'
            }}
          />
        );
      })}

      {title && (
        <div style={{ 
          fontWeight: '400', 
          fontSize: '15px', 
          color: '#fff',
          borderRadius: '12px 12px 0px 0px',
          padding: '16px 8px 20px 8px',
          background: 'linear-gradient(180deg, #430B8A 0%, #430B8A 100%)',
          opacity: 1,
          margin: '-8px -8px 0 -8px',
          width: 'calc(100% + 16px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          boxSizing: 'border-box'
        }}>
          <span style={{ lineHeight: '1', margin: '0', padding: '0', display: 'block' }}>
            {title}
          </span>
        </div>
      )}

      {children && (
        <div style={{ flex: 1, padding: '0', color: '#fff', fontSize: '15px' }}>
          {children}
        </div>
      )}

      {rightHandles.map((handle, index) => {
        const topValue = handle.style?.top || '50%';
        const rightValue = handle.style?.right !== undefined ? handle.style.right : -6;
        const handleId = handle.id || `${id}-${handle.name || `output-${index}`}`;
        return (
          <Handle
            key={handleId}
            type={handle.type || 'source'}
            position={Position.Right}
            id={handleId}
            className={handle.className || ''}
            style={{ 
              ...handle.style,
              right: rightValue,
              left: 'auto',
              top: topValue,
              transform: 'translateY(-50%)',
              width: '14px',
              height: '14px'
            }}
          />
        );
      })}
    </div>
  );
};