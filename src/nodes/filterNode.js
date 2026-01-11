// filterNode.js

import { useState } from 'react';
import { Position, useEdges } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

export const FilterNode = ({ id, data }) => {
  const [filterCriteria, setFilterCriteria] = useState(data?.filterCriteria || 'all');
  const updateNodeField = useStore((state) => state.updateNodeField);
  const edges = useEdges();

  const handleFilterChange = (e) => {
    const newCriteria = e.target.value;
    setFilterCriteria(newCriteria);
    updateNodeField(id, 'filterCriteria', newCriteria);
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
  const conditionHandleId = `${id}-condition`;
  const filteredHandleId = `${id}-filtered`;

  const handles = [
    {
      type: 'target',
      position: Position.Left,
      name: 'data',
      id: dataHandleId,
      style: { top: '30%' },
      className: isHandleConnected(dataHandleId, 'target') ? 'connected' : ''
    },
    {
      type: 'target',
      position: Position.Left,
      name: 'condition',
      id: conditionHandleId,
      style: { top: '70%' },
      className: isHandleConnected(conditionHandleId, 'target') ? 'connected' : ''
    },
    {
      type: 'source',
      position: Position.Right,
      name: 'filtered',
      id: filteredHandleId,
      className: isHandleConnected(filteredHandleId, 'source') ? 'connected' : ''
    }
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      title="Filter"
      handles={handles}
      className="filter-node"
      style={{ background: 'transparent', width: 280, maxWidth: '100%', border: '1px solid #bc7dff' }}
    >
      <div style={{ backgroundColor: '#1a0d3a', opacity: 1, padding: '16px', borderRadius: '0 0 12px 12px', margin: '-16px -8px -8px -8px', width: 'calc(100% + 16px)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <select
          value={filterCriteria}
          onChange={handleFilterChange}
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
          <option value="all" style={{ backgroundColor: '#430B8A', color: 'rgba(255, 255, 255, 0.92)' }}>All</option>
          <option value="first" style={{ backgroundColor: '#430B8A', color: 'rgba(255, 255, 255, 0.92)' }}>First N</option>
          <option value="last" style={{ backgroundColor: '#430B8A', color: 'rgba(255, 255, 255, 0.92)' }}>Last N</option>
          <option value="range" style={{ backgroundColor: '#430B8A', color: 'rgba(255, 255, 255, 0.92)' }}>Range</option>
        </select>
      </div>
    </BaseNode>
  );
};