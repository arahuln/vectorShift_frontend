// outputNode.js

import { useState } from 'react';
import { Position, useEdges } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');
  const updateNodeField = useStore((state) => state.updateNodeField);
  const edges = useEdges();

  const handleNameChange = (e) => {
    const newName = e.target.value;
    setCurrName(newName);
    updateNodeField(id, 'outputName', newName);
  };

  const handleTypeChange = (e) => {
    const newType = e.target.value;
    setOutputType(newType);
    updateNodeField(id, 'outputType', newType);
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

  const valueHandleId = `${id}-value`;

  const handles = [
    {
      type: 'target',
      position: Position.Left,
      name: 'value',
      id: valueHandleId,
      className: isHandleConnected(valueHandleId, 'target') ? 'connected' : ''
    }
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      title="Output"
      handles={handles}
      className="output-node"
      style={{ background: 'transparent', width: 280, maxWidth: '100%', border: '1px solid #bc7dff' }}
    >
      <div style={{ backgroundColor: '#1a0d3a', opacity: 1, padding: '16px', borderRadius: '0 0 12px 12px', margin: '-16px -8px -8px -8px', width: 'calc(100% + 16px)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input 
          type="text" 
          value={currName} 
          onChange={handleNameChange}
          placeholder="Enter name"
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
            minHeight: '36px'
          }}
        />
        <select 
          value={outputType} 
          onChange={handleTypeChange}
          style={{
            fontSize: '15px',
            color: 'rgba(255, 255, 255, 0.92)',
            padding: '10px 16px',
            backgroundColor: '#430B8A',
            border: 'none',
            borderRadius: '8px',
            width: '100%',
            boxSizing: 'border-box',
            appearance: 'none',
            WebkitAppearance: 'none',
            MozAppearance: 'none',
            backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.95)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right 12px center',
            backgroundSize: '16px 16px',
            paddingRight: '40px',
            fontFamily: 'inherit',
            cursor: 'pointer',
            outline: 'none',
            minHeight: '36px'
          }}
        >
          <option value="Text" style={{ backgroundColor: '#430B8A', color: 'rgba(255, 255, 255, 0.92)' }}>Text</option>
          <option value="File" style={{ backgroundColor: '#430B8A', color: 'rgba(255, 255, 255, 0.92)' }}>Image</option>
        </select>
      </div>
    </BaseNode>
  );
}
