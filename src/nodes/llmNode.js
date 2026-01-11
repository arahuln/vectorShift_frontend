// llmNode.js

import { Position, useEdges } from 'reactflow';
import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  const edges = useEdges();
  
  const isHandleConnected = (handleId, handleType) => {
    return edges.some(edge => {
      if (handleType === 'source') {
        // For source handles, check if edge comes from this node and this handle
        return edge.source === id && edge.sourceHandle === handleId;
      } else {
        // For target handles, check if edge goes to this node and this handle
        return edge.target === id && edge.targetHandle === handleId;
      }
    });
  };

  const systemHandleId = `${id}-system`;
  const promptHandleId = `${id}-prompt`;
  const responseHandleId = `${id}-response`;

  const handles = [
    {
      type: 'target',
      position: Position.Left,
      name: 'system',
      id: systemHandleId,
      style: { top: `${100/3}%` },
      className: isHandleConnected(systemHandleId, 'target') ? 'connected' : ''
    },
    {
      type: 'target',
      position: Position.Left,
      name: 'prompt',
      id: promptHandleId,
      style: { top: `${200/3}%` },
      className: isHandleConnected(promptHandleId, 'target') ? 'connected' : ''
    },
    {
      type: 'source',
      position: Position.Right,
      name: 'response',
      id: responseHandleId,
      className: isHandleConnected(responseHandleId, 'source') ? 'connected' : ''
    }
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      title="LLM"
      handles={handles}
      className="llm-node"
      style={{ background: 'transparent', width: 280, maxWidth: '100%', border: '1px solid #bc7dff' }}
    >
      <div style={{ backgroundColor: '#1a0d3a', opacity: 1, padding: '16px', borderRadius: '0 0 12px 12px', margin: '-16px -8px -8px -8px', width: 'calc(100% + 16px)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ 
          fontSize: '15px', 
          color: 'rgba(255, 255, 255, 0.92)', 
          padding: '10px 16px',
          lineHeight: '1.6',
          textAlign: 'left',
          minHeight: '36px',
          display: 'flex',
          alignItems: 'center'
        }}>
          This is a LLM.
        </div>
      </div>
    </BaseNode>
  );
}
