// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <div className="pipeline-toolbar" style={{ 
            padding: '12px 20px', 
            backgroundColor: 'rgba(26, 13, 58, 0.85)',
            borderBottom: '1px solid rgba(188, 125, 255, 0.25)',
            boxShadow: '0 2px 8px rgba(19, 16, 24, 0.5)',
            backdropFilter: 'blur(10px)'
        }}>
            <div style={{ 
                display: 'flex', 
                alignItems: 'center',
                gap: '16px',
                flexWrap: 'wrap'
            }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginRight: '8px'
                }}>
                    <h2 style={{ 
                        margin: '0', 
                        fontSize: '15px', 
                        fontWeight: '600', 
                        color: 'rgba(255, 255, 255, 0.95)',
                        letterSpacing: '0.2px',
                        userSelect: 'none'
                    }}>
                        Nodes
                    </h2>
                    <span className="toolbar-hint" style={{
                        fontSize: '13px',
                        color: 'rgba(255, 255, 255, 0.5)',
                        fontStyle: 'normal',
                        fontWeight: '400',
                        whiteSpace: 'nowrap'
                    }}>
                        Drag to canvas
                    </span>
                </div>
                <div style={{
                    width: '1px',
                    height: '20px',
                    backgroundColor: 'rgba(188, 125, 255, 0.2)',
                    margin: '0 4px'
                }}></div>
                <div style={{ 
                    display: 'flex', 
                    alignItems: 'center',
                    gap: '8px',
                    flexWrap: 'wrap'
                }}>
                    <DraggableNode type='customInput' label='Input' />
                    <DraggableNode type='llm' label='LLM' />
                    <DraggableNode type='customOutput' label='Output' />
                    <DraggableNode type='text' label='Text' />
                    <DraggableNode type='number' label='Number' />
                    <DraggableNode type='condition' label='Condition' />
                    <DraggableNode type='transform' label='Transform' />
                    <DraggableNode type='filter' label='Filter' />
                    <DraggableNode type='aggregate' label='Aggregate' />
                </div>
            </div>
        </div>
    );
};
