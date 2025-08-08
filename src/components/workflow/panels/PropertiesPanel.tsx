import React from 'react';
import { motion } from 'framer-motion';
import { useWorkflowStore } from '../../../stores/workflowStore';
import { Settings, Type, Hash, ToggleLeft, List } from 'lucide-react';

export function PropertiesPanel() {
  const { selectedNodes, currentWorkflow, updateNode } = useWorkflowStore();

  if (selectedNodes.length !== 1) {
    return (
      <div className="p-4 text-center text-gray-500">
        <Settings className="h-8 w-8 mx-auto mb-2 opacity-50" />
        <p className="text-sm">Select a single node to edit properties</p>
      </div>
    );
  }

  const selectedNode = currentWorkflow?.nodes.find(node => node.id === selectedNodes[0]);
  if (!selectedNode) return null;

  const handleUpdateProperty = (path: string, value: any) => {
    const pathParts = path.split('.');
    const updates: any = {};
    
    if (pathParts[0] === 'data') {
      updates.data = { ...selectedNode.data };
      let current = updates.data;
      
      for (let i = 1; i < pathParts.length - 1; i++) {
        current[pathParts[i]] = current[pathParts[i]] || {};
        current = current[pathParts[i]];
      }
      
      current[pathParts[pathParts.length - 1]] = value;
    } else {
      updates[pathParts[0]] = value;
    }
    
    updateNode(selectedNode.id, updates);
  };

  const renderConfigField = (key: string, value: any, path: string) => {
    const fieldPath = `${path}.${key}`;
    
    if (typeof value === 'boolean') {
      return (
        <div key={key} className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-700">{key}</label>
          <button
            onClick={() => handleUpdateProperty(fieldPath, !value)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              value ? 'bg-blue-600' : 'bg-gray-200'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                value ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      );
    }
    
    if (typeof value === 'number') {
      return (
        <div key={key} className="space-y-1">
          <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
            <Hash className="h-3 w-3" />
            {key}
          </label>
          <input
            type="number"
            value={value}
            onChange={(e) => handleUpdateProperty(fieldPath, parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      );
    }
    
    if (typeof value === 'string') {
      return (
        <div key={key} className="space-y-1">
          <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
            <Type className="h-3 w-3" />
            {key}
          </label>
          {value.length > 50 ? (
            <textarea
              value={value}
              onChange={(e) => handleUpdateProperty(fieldPath, e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          ) : (
            <input
              type="text"
              value={value}
              onChange={(e) => handleUpdateProperty(fieldPath, e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          )}
        </div>
      );
    }
    
    if (Array.isArray(value)) {
      return (
        <div key={key} className="space-y-1">
          <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
            <List className="h-3 w-3" />
            {key}
          </label>
          <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
            Array with {value.length} items
          </div>
        </div>
      );
    }
    
    return (
      <div key={key} className="space-y-1">
        <label className="text-sm font-medium text-gray-700">{key}</label>
        <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
          {typeof value} value
        </div>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="h-full bg-white border-l border-gray-200 w-80 flex flex-col"
    >
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Settings className="h-5 w-5" />
          Properties
        </h3>
        <p className="text-sm text-gray-600 mt-1">{selectedNode.data.label}</p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Basic Properties */}
        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-gray-900 border-b border-gray-200 pb-2">
            Basic Properties
          </h4>
          
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Label</label>
            <input
              type="text"
              value={selectedNode.data.label}
              onChange={(e) => handleUpdateProperty('data.label', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Description</label>
            <textarea
              value={selectedNode.data.description || ''}
              onChange={(e) => handleUpdateProperty('data.description', e.target.value)}
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              placeholder="Enter description..."
            />
          </div>
        </div>
        
        {/* Configuration */}
        {selectedNode.data.config && Object.keys(selectedNode.data.config).length > 0 && (
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-gray-900 border-b border-gray-200 pb-2">
              Configuration
            </h4>
            <div className="space-y-4">
              {Object.entries(selectedNode.data.config).map(([key, value]) =>
                renderConfigField(key, value, 'data.config')
              )}
            </div>
          </div>
        )}
        
        {/* Input/Output Ports */}
        {(selectedNode.data.inputs?.length || selectedNode.data.outputs?.length) && (
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-gray-900 border-b border-gray-200 pb-2">
              Ports
            </h4>
            
            {selectedNode.data.inputs && selectedNode.data.inputs.length > 0 && (
              <div>
                <h5 className="text-xs font-medium text-gray-600 mb-2">Inputs</h5>
                <div className="space-y-2">
                  {selectedNode.data.inputs.map((input) => (
                    <div key={input.id} className="bg-gray-50 p-2 rounded text-xs">
                      <div className="font-medium">{input.name}</div>
                      <div className="text-gray-500">{input.type}</div>
                      {input.description && (
                        <div className="text-gray-600 mt-1">{input.description}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {selectedNode.data.outputs && selectedNode.data.outputs.length > 0 && (
              <div>
                <h5 className="text-xs font-medium text-gray-600 mb-2">Outputs</h5>
                <div className="space-y-2">
                  {selectedNode.data.outputs.map((output) => (
                    <div key={output.id} className="bg-gray-50 p-2 rounded text-xs">
                      <div className="font-medium">{output.name}</div>
                      <div className="text-gray-500">{output.type}</div>
                      {output.description && (
                        <div className="text-gray-600 mt-1">{output.description}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
