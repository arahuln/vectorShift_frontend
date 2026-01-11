// submit.js

import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { Modal } from './Modal';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';
const PARSE_ENDPOINT = `${API_BASE_URL}/pipelines/parse`;
const REQUEST_TIMEOUT_MS = 10000;

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

const validatePipeline = (nodes, edges) => {
  if (!Array.isArray(nodes)) {
    return 'Invalid pipeline: nodes must be an array';
  }
  if (!Array.isArray(edges)) {
    return 'Invalid pipeline: edges must be an array';
  }
  
  for (const node of nodes) {
    if (!node || typeof node !== 'object') {
      return 'Invalid pipeline: all nodes must be objects';
    }
    if (!node.id || typeof node.id !== 'string') {
      return 'Invalid pipeline: all nodes must have a valid id';
    }
  }
  
  for (const edge of edges) {
    if (!edge || typeof edge !== 'object') {
      return 'Invalid pipeline: all edges must be objects';
    }
    if (!edge.source || !edge.target) {
      return 'Invalid pipeline: all edges must have source and target';
    }
  }
  
  return null;
};

const formatAnalysisResult = (result) => {
  if (!result || typeof result !== 'object') {
    return 'Error: Invalid response from server';
  }
  
  const numNodes = result.num_nodes ?? 0;
  const numEdges = result.num_edges ?? 0;
  const isDag = result.is_dag ?? false;
  
  return `Pipeline Analysis Results\n\n` +
    `• Number of Nodes: ${numNodes}\n` +
    `• Number of Edges: ${numEdges}\n` +
    `• Is Valid DAG: ${isDag ? 'Yes ✓' : 'No ✗'}`;
};

const fetchPipelineAnalysis = async (pipelineData) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  
  try {
    const formData = new FormData();
    formData.append('pipeline', JSON.stringify(pipelineData));
    
    const response = await fetch(PARSE_ENDPOINT, {
      method: 'POST',
      body: formData,
      signal: controller.signal,
    });
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      const errorText = await response.text();
      let errorMessage = `Server error: ${response.status}`;
      
      try {
        const errorData = JSON.parse(errorText);
        if (errorData.detail) {
          errorMessage = errorData.detail;
        }
      } catch {
        if (errorText) {
          errorMessage = errorText;
        }
      }
      
      throw new Error(errorMessage);
    }
    
    const result = await response.json();
    return result;
  } catch (error) {
    clearTimeout(timeoutId);
    
    if (error.name === 'AbortError') {
      throw new Error('Request timeout: Server did not respond in time');
    }
    
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error('Network error: Could not connect to server. Is the backend running?');
    }
    
    throw error;
  }
};

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modal, setModal] = useState({ isOpen: false, title: '', message: '', type: 'info' });

  const showModal = (title, message, type = 'info') => {
    setModal({ isOpen: true, title, message, type });
  };

  const closeModal = () => {
    setModal({ ...modal, isOpen: false });
  };

  const handleSubmit = async () => {
    const validationError = validatePipeline(nodes, edges);
    if (validationError) {
      showModal('Validation Error', validationError, 'error');
      return;
    }
    
    if (nodes.length === 0 && edges.length === 0) {
      showModal('Empty Pipeline', 'Pipeline is empty. Please add at least one node.', 'error');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const pipelineData = {
        nodes: nodes.map(node => ({
          id: node.id,
          type: node.type,
          position: node.position,
          data: node.data
        })),
        edges: edges.map(edge => ({
          id: edge.id,
          source: edge.source,
          target: edge.target,
          sourceHandle: edge.sourceHandle,
          targetHandle: edge.targetHandle
        }))
      };

      const result = await fetchPipelineAnalysis(pipelineData);
      const message = formatAnalysisResult(result);
      showModal('Pipeline Analysis', message, 'success');
    } catch (error) {
      console.error('Error submitting pipeline:', error);
      const errorMessage = error.message || 'Unknown error occurred';
      showModal('Error', `Error submitting pipeline: ${errorMessage}`, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const buttonContainerStyle = {
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center',
    padding: '10px 16px',
    backgroundColor: 'rgba(26, 13, 58, 0.85)',
    borderTop: '1px solid rgba(188, 125, 255, 0.25)',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 -2px 8px rgba(19, 16, 24, 0.5)',
    position: 'relative',
    zIndex: 10,
    width: '100%',
    boxSizing: 'border-box'
  };

  const buttonBaseStyle = {
    padding: '8px 20px',
    fontSize: '15px',
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.92)',
    backgroundColor: isSubmitting ? 'rgba(67, 11, 138, 0.6)' : 'rgba(188, 125, 255, 0.8)',
    border: '1px solid rgba(188, 125, 255, 0.5)',
    borderRadius: '6px',
    cursor: isSubmitting ? 'not-allowed' : 'pointer',
    boxShadow: isSubmitting 
      ? '0 2px 4px rgba(19, 16, 24, 0.4)' 
      : '0 2px 6px rgba(188, 125, 255, 0.3), 0 1px 3px rgba(19, 16, 24, 0.5)',
    transition: 'all 0.15s ease',
    opacity: isSubmitting ? 0.6 : 1,
  };

  const handleMouseEnter = (e) => {
    if (!isSubmitting) {
      e.target.style.backgroundColor = 'rgba(188, 125, 255, 0.95)';
      e.target.style.boxShadow = '0 4px 10px rgba(188, 125, 255, 0.4), 0 2px 4px rgba(19, 16, 24, 0.6)';
      e.target.style.borderColor = 'rgba(188, 125, 255, 0.7)';
      e.target.style.transform = 'translateY(-1px)';
    }
  };

  const handleMouseLeave = (e) => {
    if (!isSubmitting) {
      e.target.style.backgroundColor = 'rgba(188, 125, 255, 0.8)';
      e.target.style.boxShadow = '0 2px 6px rgba(188, 125, 255, 0.3), 0 1px 3px rgba(19, 16, 24, 0.5)';
      e.target.style.borderColor = 'rgba(188, 125, 255, 0.5)';
      e.target.style.transform = 'translateY(0)';
    }
  };

  return (
    <>
      <Modal
        isOpen={modal.isOpen}
        onClose={closeModal}
        title={modal.title}
        message={modal.message}
        type={modal.type}
      />
      <div className="submit-button-container" style={buttonContainerStyle}>
        <button 
          type="button"
          className="submit-button"
          onClick={handleSubmit}
          disabled={isSubmitting}
          style={buttonBaseStyle}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          aria-label={isSubmitting ? 'Submitting pipeline...' : 'Submit pipeline for analysis'}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Pipeline'}
        </button>
      </div>
    </>
  );
}
