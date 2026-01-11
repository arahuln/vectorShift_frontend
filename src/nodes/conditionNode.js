// conditionNode.js

import { useState } from 'react';
import { Position, useEdges } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

export const ConditionNode = ({ id, data }) => {
  const [operator, setOperator] = useState(data?.operator || 'equals');
  const updateNodeField = useStore((state) => state.updateNodeField);
  const edges = useEdges();

  const handleOperatorChange = (e) => {
    const newOperator = e.target.value;
    setOperator(newOperator);
    updateNodeField(id, 'operator', newOperator);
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

  const leftHandleId = `${id}-left`;
  const rightHandleId = `${id}-right`;
  const trueHandleId = `${id}-true`;
  const falseHandleId = `${id}-false`;

  const handles = [
    {
      type: 'target',
      position: Position.Left,
      name: 'left',
      id: leftHandleId,
      style: { top: '30%' },
      className: isHandleConnected(leftHandleId, 'target') ? 'connected' : ''
    },
    {
      type: 'target',
      position: Position.Left,
      name: 'right',
      id: rightHandleId,
      style: { top: '70%' },
      className: isHandleConnected(rightHandleId, 'target') ? 'connected' : ''
    },
    {
      type: 'source',
      position: Position.Right,
      name: 'true',
      id: trueHandleId,
      style: { top: '30%' },
      className: isHandleConnected(trueHandleId, 'source') ? 'connected' : ''
    },
    {
      type: 'source',
      position: Position.Right,
      name: 'false',
      id: falseHandleId,
      style: { top: '70%' },
      className: isHandleConnected(falseHandleId, 'source') ? 'connected' : ''
    }
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      title="Condition"
      handles={handles}
      className="condition-node"
      style={{ background: 'transparent', width: 280, maxWidth: '100%', border: '1px solid #bc7dff' }}
    >
      <div style={{ backgroundColor: '#1a0d3a', opacity: 1, padding: '16px', borderRadius: '0 0 12px 12px', margin: '-16px -8px -8px -8px', width: 'calc(100% + 16px)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <select
          value={operator}
          onChange={handleOperatorChange}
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
          <option value="equals" style={{ backgroundColor: '#430B8A', color: 'rgba(255, 255, 255, 0.92)' }}>Equals</option>
          <option value="greater" style={{ backgroundColor: '#430B8A', color: 'rgba(255, 255, 255, 0.92)' }}>Greater Than</option>
          <option value="less" style={{ backgroundColor: '#430B8A', color: 'rgba(255, 255, 255, 0.92)' }}>Less Than</option>
          <option value="contains" style={{ backgroundColor: '#430B8A', color: 'rgba(255, 255, 255, 0.92)' }}>Contains</option>
        </select>
      </div>
    </BaseNode>
  );
};