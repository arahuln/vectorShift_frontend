// aggregateNode.js

import { useState } from 'react';
import { Position, useEdges } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

export const AggregateNode = ({ id, data }) => {
  const [aggregationType, setAggregationType] = useState(data?.aggregationType || 'sum');
  const updateNodeField = useStore((state) => state.updateNodeField);
  const edges = useEdges();

  const handleAggregationChange = (e) => {
    const newType = e.target.value;
    setAggregationType(newType);
    updateNodeField(id, 'aggregationType', newType);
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

  const dataHandleId = `${id}-data`;
  const resultHandleId = `${id}-result`;

  const handles = [
    {
      type: 'target',
      position: Position.Left,
      name: 'data',
      id: dataHandleId,
      className: isHandleConnected(dataHandleId, 'target') ? 'connected' : ''
    },
    {
      type: 'source',
      position: Position.Right,
      name: 'result',
      id: resultHandleId,
      className: isHandleConnected(resultHandleId, 'source') ? 'connected' : ''
    }
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      title="Aggregate"
      handles={handles}
      className="aggregate-node"
      style={{ background: 'transparent', width: 280, maxWidth: '100%', border: '1px solid #bc7dff' }}
    >
      <div style={{ backgroundColor: '#1a0d3a', opacity: 1, padding: '16px', borderRadius: '0 0 12px 12px', margin: '-16px -8px -8px -8px', width: 'calc(100% + 16px)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <select
          value={aggregationType}
          onChange={handleAggregationChange}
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
          <option value="sum" style={{ backgroundColor: '#430B8A', color: 'rgba(255, 255, 255, 0.92)' }}>Sum</option>
          <option value="average" style={{ backgroundColor: '#430B8A', color: 'rgba(255, 255, 255, 0.92)' }}>Average</option>
          <option value="max" style={{ backgroundColor: '#430B8A', color: 'rgba(255, 255, 255, 0.92)' }}>Maximum</option>
          <option value="min" style={{ backgroundColor: '#430B8A', color: 'rgba(255, 255, 255, 0.92)' }}>Minimum</option>
          <option value="count" style={{ backgroundColor: '#430B8A', color: 'rgba(255, 255, 255, 0.92)' }}>Count</option>
        </select>
      </div>
    </BaseNode>
  );
};