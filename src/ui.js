// ui.js
// Displays the drag-and-drop UI
// --------------------------------------------------

import { useState, useRef, useCallback, useEffect } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { NumberNode } from './nodes/numberNode';
import { ConditionNode } from './nodes/conditionNode';
import { TransformNode } from './nodes/transformNode';
import { FilterNode } from './nodes/filterNode';
import { AggregateNode } from './nodes/aggregateNode';

import 'reactflow/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };
const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  number: NumberNode,
  condition: ConditionNode,
  transform: TransformNode,
  filter: FilterNode,
  aggregate: AggregateNode,
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

const getInitNodeData = (nodeID, type) => {
  let nodeData = { id: nodeID, nodeType: `${type}` };
  return nodeData;
};

export const PipelineUI = () => {
    const reactFlowWrapper = useRef(null);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    const activeDragTypeRef = useRef(null);
    const {
      nodes,
      edges,
      getNodeID,
      addNode,
      onNodesChange,
      onEdgesChange,
      onConnect
    } = useStore(selector, shallow);

    const onDrop = useCallback(
        (event) => {
          event.preventDefault();
    
          const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
          if (event?.dataTransfer?.getData('application/reactflow')) {
            const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
            const type = appData?.nodeType;
      
            // check if the dropped element is valid
            if (typeof type === 'undefined' || !type) {
              return;
            }
      
            const position = reactFlowInstance.project({
              x: event.clientX - reactFlowBounds.left,
              y: event.clientY - reactFlowBounds.top,
            });

            const nodeID = getNodeID(type);
            const newNode = {
              id: nodeID,
              type,
              position,
              data: getInitNodeData(nodeID, type),
            };
      
            addNode(newNode);
          }
        },
        [reactFlowInstance, getNodeID, addNode]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    // Set up global touch drag handler using useEffect
    useEffect(() => {
      const handleTouchMove = (event) => {
        if (activeDragTypeRef.current) {
          event.preventDefault();
        }
      };

      const handleTouchEnd = (event) => {
        if (activeDragTypeRef.current && reactFlowInstance && reactFlowWrapper.current) {
          event.preventDefault();
          const touch = event.changedTouches[0];
          const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
          
          // Check if touch ended within the canvas area
          if (
            touch.clientX >= reactFlowBounds.left &&
            touch.clientX <= reactFlowBounds.right &&
            touch.clientY >= reactFlowBounds.top &&
            touch.clientY <= reactFlowBounds.bottom
          ) {
            const position = reactFlowInstance.project({
              x: touch.clientX - reactFlowBounds.left,
              y: touch.clientY - reactFlowBounds.top,
            });

            const nodeID = getNodeID(activeDragTypeRef.current);
            const newNode = {
              id: nodeID,
              type: activeDragTypeRef.current,
              position,
              data: getInitNodeData(nodeID, activeDragTypeRef.current),
            };
      
            addNode(newNode);
          }
          
          activeDragTypeRef.current = null;
          document.removeEventListener('touchmove', handleTouchMove);
          document.removeEventListener('touchend', handleTouchEnd);
        }
      };

      const handleTouchDragStart = (event) => {
        const nodeType = event.detail.nodeType;
        const element = event.detail.element;
        activeDragTypeRef.current = nodeType;
        
        // Store element reference for cleanup
        const resetOpacity = () => {
          if (element && element.style) {
            element.style.opacity = '1';
          }
        };
        
        // Wrap handleTouchEnd to also reset opacity
        const wrappedHandleTouchEnd = (e) => {
          handleTouchEnd(e);
          resetOpacity();
        };
        
        document.addEventListener('touchmove', handleTouchMove, { passive: false });
        document.addEventListener('touchend', wrappedHandleTouchEnd, { passive: false });
      };

      window.addEventListener('touchDragStart', handleTouchDragStart);
      return () => {
        window.removeEventListener('touchDragStart', handleTouchDragStart);
        document.removeEventListener('touchmove', handleTouchMove);
        document.removeEventListener('touchend', handleTouchEnd);
      };
    }, [reactFlowInstance, getNodeID, addNode]);

    return (
        <>
        <div ref={reactFlowWrapper} style={{width: '100%', height: '100%', backgroundColor: '#131018'}}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onDrop={onDrop}
                onDragOver={onDragOver}
                onInit={setReactFlowInstance}
                nodeTypes={nodeTypes}
                proOptions={proOptions}
                snapGrid={[gridSize, gridSize]}
                connectionLineType='smoothstep'
                fitView
                nodesDraggable={true}
                nodesConnectable={true}
                elementsSelectable={true}
                panOnScroll={true}
                zoomOnScroll={true}
                zoomOnPinch={true}
                zoomOnDoubleClick={true}
            >
                <Background 
                    color="#e6ddfd" 
                    gap={gridSize} 
                    size={1}
                    variant="dots"
                />
                <Controls />
                <MiniMap 
                    nodeColor={(node) => {
                        if (node.type === 'customInput') return '#bc7dff';
                        if (node.type === 'customOutput') return '#82cef3';
                        if (node.type === 'llm') return '#bc7dff';
                        if (node.type === 'text') return '#82cef3';
                        return '#430b8a';
                    }}
                    maskColor="rgba(188, 125, 255, 0.25)"
                />
            </ReactFlow>
        </div>
        </>
    )
}
