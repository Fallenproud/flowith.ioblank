import React from 'react';
import { motion } from 'framer-motion';
import { useWorkflowStore } from '../../stores/workflowStore';
import { 
  Copy, 
  Trash2, 
  Settings, 
  Play, 
  Square,
  Code,
  Eye,
  EyeOff
} from 'lucide-react';

export function NodeToolbar() {
  const { 
    selectedNodes, 
    currentWorkflow,
    duplicateNode, 
    deleteNode,
    setActivePanel,
    activePanel
  } = useWorkflowStore();

  if (selectedNodes.length === 0) return null;

  const selectedNode = currentWorkflow?.nodes.find(node => node.id === selectedNodes[0]);
  const isMultipleSelection = selectedNodes.length > 1;

  const handleDuplicate = () => {
    selectedNodes.forEach(nodeId => duplicateNode(nodeId));
  };

  const handleDelete = () => {
    if (confirm(`Delete ${selectedNodes.length} node(s)?`)) {
      selectedNodes.forEach(nodeId => deleteNode(nodeId));
    }
  };

  const handleToggleProperties = () => {
    setActivePanel(activePanel === 'properties' ? null : 'properties');
  };

  const handleToggleCode = () => {
    setActivePanel(activePanel === 'code' ? null : 'code');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      className="absolute top-4 right-4 bg-white shadow-lg border border-gray-200 rounded-lg p-2 flex items-center gap-1 z-10"
    >
      {!isMultipleSelection && (
        <>
          <button
            onClick={handleToggleProperties}
            className={`p-2 rounded hover:bg-gray-100 transition-colors ${
              activePanel === 'properties' ? 'bg-blue-100 text-blue-600' : 'text-gray-600'
            }`}
            title="Properties"
          >
            <Settings className="h-4 w-4" />
          </button>
          
          <button
            onClick={handleToggleCode}
            className={`p-2 rounded hover:bg-gray-100 transition-colors ${
              activePanel === 'code' ? 'bg-blue-100 text-blue-600' : 'text-gray-600'
            }`}
            title="Code Editor"
          >
            <Code className="h-4 w-4" />
          </button>
          
          <div className="w-px h-6 bg-gray-300 mx-1"></div>
        </>
      )}
      
      <button
        onClick={handleDuplicate}
        className="p-2 rounded hover:bg-gray-100 text-gray-600 transition-colors"
        title={`Duplicate ${selectedNodes.length} node(s)`}
      >
        <Copy className="h-4 w-4" />
      </button>
      
      <button
        onClick={handleDelete}
        className="p-2 rounded hover:bg-red-100 text-red-600 transition-colors"
        title={`Delete ${selectedNodes.length} node(s)`}
      >
        <Trash2 className="h-4 w-4" />
      </button>
      
      {!isMultipleSelection && selectedNode && (
        <>
          <div className="w-px h-6 bg-gray-300 mx-1"></div>
          
          <div className="px-2 py-1 text-xs text-gray-500 font-medium">
            {selectedNode.data.label}
          </div>
        </>
      )}
      
      {isMultipleSelection && (
        <div className="px-2 py-1 text-xs text-gray-500 font-medium">
          {selectedNodes.length} nodes selected
        </div>
      )}
    </motion.div>
  );
}
