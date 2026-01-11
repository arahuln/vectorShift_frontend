// numberNode.js

import { useState } from 'react';
import { Position, useEdges } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

export const NumberNode = ({ id, data }) => {
  const [value, setValue] = useState(data?.value !== undefined ? data.value : 0);
  const updateNodeField = useStore((state) => state.updateNodeField);
  const edges = useEdges();

  const handleValueChange = (e) => {
    const newValue = parseFloat(e.target.value) || 0;
    setValue(newValue);
    updateNodeField(id, 'value', newValue);
  };

  const isHandleConnected = (handleId, handleType) => {
    return edges.some(edge => {
      if (handleType === 'source') {
        return edge.source === id && edge.sourceHandle === handleId;
      } else {
        return edge.target === id && edge.targetHandle === handleId;
      }
    });
  };

  const numberHandleId = `${id}-number`;

  const handles = [
    {
      type: 'source',
      position: Position.Right,
      name: 'number',
      id: numberHandleId,
      className: isHandleConnected(numberHandleId, 'source') ? 'connected' : ''
    }
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      title="Number"
      handles={handles}
      className="number-node"
      style={{ background: 'transparent', width: 280, maxWidth: '100%', border: '1px solid #bc7dff' }}
    >
      <div style={{ backgroundColor: '#1a0d3a', opacity: 1, padding: '16px', borderRadius: '0 0 12px 12px', margin: '-16px -8px -8px -8px', width: 'calc(100% + 16px)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input
          type="number"
          value={value}
          onChange={handleValueChange}
          placeholder="Enter number"
          style={{
            fontSize: '15px',
            color: 'rgba(255, 255, 255, 0.92)',
            padding: '10px 16px',
            backgroundColor: '#430B8A',
            border: 'none',
            borderRadius: '8px',
            width: '100%',
            boxSizing: 'border-box',
            textAlign: 'left',
            fontFamily: 'inherit',
            outline: 'none',
            minHeight: '36px',
            appearance: 'textfield',
            WebkitAppearance: 'none',
            MozAppearance: 'textfield'
          }}
        />
      </div>
    </BaseNode>
  );
};