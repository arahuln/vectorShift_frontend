// textNode.js

import { useState, useEffect, useRef, useCallback } from 'react';
import { Position, useEdges } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

const MIN_NODE_WIDTH = 400;
const MAX_NODE_WIDTH = 1000;
const WIDTH_PER_CHAR = 8;
const WIDTH_PADDING = 100;
const MIN_TEXTAREA_HEIGHT = 80; // ~3-4 lines at 13px font, 1.5 line-height
const MAX_TEXTAREA_HEIGHT = 400; // Maximum height before scrolling
const LINE_HEIGHT = 1.5; // Matches textarea lineHeight

const BRACE_PATTERN = /\{\{\s*([^}]+?)\s*\}\}/g;

const isValidIdentifier = (name) => {
  if (!name || typeof name !== 'string') {
    return false;
  }
  const trimmed = name.trim();
  if (trimmed.length === 0) {
    return false;
  }
  return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(trimmed);
};

const extractVariables = (text) => {
  if (!text || typeof text !== 'string') {
    return [];
  }

  const variables = new Set();
  const matches = text.matchAll(BRACE_PATTERN);
  
  for (const match of matches) {
    const extractedName = match[1]?.trim();
    if (extractedName && isValidIdentifier(extractedName)) {
      variables.add(extractedName);
    }
  }
  
  return Array.from(variables);
};

const calculateNodeWidth = (text) => {
  if (!text || text.trim().length === 0) return 720;
  const lines = text.split('\n');
  if (lines.length === 0) return 720;
  const lineLengths = lines.map(line => line.length || 0);
  const maxLineLength = Math.max(...lineLengths);
  if (maxLineLength === 0 || !isFinite(maxLineLength)) return 720;
  const calculatedWidth = maxLineLength * WIDTH_PER_CHAR + WIDTH_PADDING;
  return Math.min(MAX_NODE_WIDTH, Math.max(MIN_NODE_WIDTH, calculatedWidth));
};


const calculateHandlePosition = (index, totalHandles) => {
  if (totalHandles === 0) return '50%';
  return `${((index + 1) * 100) / (totalHandles + 1)}%`;
};

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);
  const updateNodeField = useStore((state) => state.updateNodeField);
  const edges = useEdges();

  const nodeId = id || 'unknown';

  const isHandleConnected = (handleId, handleType) => {
    return edges.some(edge => {
      if (handleType === 'source') {
        return edge.source === nodeId && edge.sourceHandle === handleId;
      } else {
        return edge.target === nodeId && edge.targetHandle === handleId;
      }
    });
  };

  useEffect(() => {
    if (!nodeId || nodeId === 'unknown') {
      console.error('TextNode: id prop is required');
      return;
    }
    
    const extractedVars = extractVariables(currText);
    setVariables(extractedVars);
    
    try {
      updateNodeField(nodeId, 'text', currText);
      updateNodeField(nodeId, 'variables', extractedVars);
    } catch (error) {
      console.error('TextNode: Failed to update node field', error);
    }
  }, [currText, nodeId, updateNodeField]);

  // Auto-resize textarea height based on content
  useEffect(() => {
    if (textareaRef.current) {
      // Reset height to auto to get accurate scrollHeight
      textareaRef.current.style.height = 'auto';
      // Get the actual content height (includes padding)
      const scrollHeight = textareaRef.current.scrollHeight;
      // Calculate height with min/max constraints
      const newHeight = Math.min(
        MAX_TEXTAREA_HEIGHT, 
        Math.max(MIN_TEXTAREA_HEIGHT, scrollHeight)
      );
      // Apply the new height
      textareaRef.current.style.height = `${newHeight}px`;
    }
  }, [currText]);

  // Also resize on mount to handle initial content
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const scrollHeight = textareaRef.current.scrollHeight;
      const newHeight = Math.min(
        MAX_TEXTAREA_HEIGHT, 
        Math.max(MIN_TEXTAREA_HEIGHT, scrollHeight)
      );
      textareaRef.current.style.height = `${newHeight}px`;
    }
  }, []); // Run once on mount

  const handleTextChange = useCallback((e) => {
    if (!e || !e.target) return;
    setCurrText(e.target.value || '');
  }, []);

  const outputHandleId = `${nodeId}-output`;

  const handles = [
    ...variables.map((varName, index) => {
      const handleId = `${nodeId}-${varName}`;
      return {
        type: 'target',
        position: Position.Left,
        name: varName,
        id: handleId,
        style: { 
          top: calculateHandlePosition(index, variables.length)
        },
        className: isHandleConnected(handleId, 'target') ? 'connected' : ''
      };
    }),
    {
      type: 'source',
      position: Position.Right,
      name: 'output',
      id: outputHandleId,
      className: isHandleConnected(outputHandleId, 'source') ? 'connected' : ''
    }
  ];

  const dynamicWidth = calculateNodeWidth(currText);

  if (!nodeId || nodeId === 'unknown') {
    return (
      <div style={{ padding: '12px', border: '1px solid red', color: 'red' }}>
        Error: TextNode requires an id prop
      </div>
    );
  }

  return (
    <BaseNode
      id={nodeId}
      data={data}
      title="Text"
      handles={handles}
      className="text-node"
      style={{ 
        background: 'transparent',
        width: dynamicWidth,
        border: '1px solid #bc7dff'
      }}
    >
      <div style={{ backgroundColor: '#1a0d3a', opacity: 1, padding: '16px', borderRadius: '0 0 12px 12px', margin: '-16px -8px -8px -8px', width: 'calc(100% + 16px)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          placeholder="Instruction text"
          style={{
            fontSize: '15px',
            color: 'rgba(255, 255, 255, 0.92)',
            padding: '10px 16px',
            backgroundColor: '#430B8A',
            border: 'none',
            borderRadius: '8px',
            width: '100%',
            minHeight: `${MIN_TEXTAREA_HEIGHT}px`,
            maxHeight: `${MAX_TEXTAREA_HEIGHT}px`,
            boxSizing: 'border-box',
            textAlign: 'left',
            fontFamily: 'inherit',
            outline: 'none',
            resize: 'none',
            lineHeight: LINE_HEIGHT.toString(),
            overflowY: 'auto',
            overflowX: 'hidden'
          }}
        />
        {variables.length > 0 && (
          <div style={{ 
            fontSize: '13px', 
            color: 'rgba(255, 255, 255, 0.85)', 
            padding: '10px 16px',
            borderRadius: '8px',
            backgroundColor: '#430B8A',
            minHeight: '36px',
            width: '100%',
            boxSizing: 'border-box',
            wordWrap: 'break-word',
            overflowWrap: 'break-word',
            whiteSpace: 'normal',
            overflow: 'visible'
          }}>
            Variables: {variables.join(', ')}
          </div>
        )}
      </div>
    </BaseNode>
  );
}
