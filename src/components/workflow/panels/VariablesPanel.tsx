import React from 'react';
import { motion } from 'framer-motion';
import { useWorkflowStore } from '../../../stores/workflowStore';
import { Database, Plus, Trash2, Edit3, Save, X } from 'lucide-react';

export function VariablesPanel() {
  const { currentWorkflow, updateWorkflow } = useWorkflowStore();
  const [editingVariable, setEditingVariable] = React.useState<string | null>(null);
  const [newVariable, setNewVariable] = React.useState({ key: '', value: '', type: 'string' });
  const [isAddingVariable, setIsAddingVariable] = React.useState(false);

  const variables = currentWorkflow?.variables || {};

  const handleAddVariable = () => {
    if (!newVariable.key.trim()) return;
    
    let value: any = newVariable.value;
    try {
      if (newVariable.type === 'number') {
        value = parseFloat(newVariable.value) || 0;
      } else if (newVariable.type === 'boolean') {
        value = newVariable.value.toLowerCase() === 'true';
      } else if (newVariable.type === 'object' || newVariable.type === 'array') {
        value = JSON.parse(newVariable.value);
      }
    } catch (error) {
      alert('Invalid JSON format');
      return;
    }

    updateWorkflow({
      variables: {
        ...variables,
        [newVariable.key]: value,
      },
    });

    setNewVariable({ key: '', value: '', type: 'string' });
    setIsAddingVariable(false);
  };

  const handleUpdateVariable = (key: string, value: any) => {
    updateWorkflow({
      variables: {
        ...variables,
        [key]: value,
      },
    });
    setEditingVariable(null);
  };

  const handleDeleteVariable = (key: string) => {
    if (confirm(`Delete variable "${key}"?`)) {
      const newVariables = { ...variables };
      delete newVariables[key];
      updateWorkflow({ variables: newVariables });
    }
  };

  const getVariableType = (value: any): string => {
    if (Array.isArray(value)) return 'array';
    if (value === null) return 'null';
    return typeof value;
  };

  const formatValue = (value: any): string => {
    if (typeof value === 'object') {
      return JSON.stringify(value, null, 2);
    }
    return String(value);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="h-full bg-white border-l border-gray-200 w-80 flex flex-col"
    >
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Database className="h-5 w-5" />
            Variables
          </h3>
          <button
            onClick={() => setIsAddingVariable(true)}
            className="p-1 rounded hover:bg-gray-100 text-gray-600"
            title="Add variable"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
        
        <p className="text-sm text-gray-600">
          Workflow variables ({Object.keys(variables).length})
        </p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {/* Add Variable Form */}
        {isAddingVariable && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-blue-50 border border-blue-200 rounded-lg p-3 space-y-3"
          >
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-medium text-blue-900">Add Variable</h4>
              <button
                onClick={() => setIsAddingVariable(false)}
                className="text-blue-600 hover:text-blue-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Variable name"
                value={newVariable.key}
                onChange={(e) => setNewVariable({ ...newVariable, key: e.target.value })}
                className="w-full px-2 py-1 border border-blue-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              
              <select
                value={newVariable.type}
                onChange={(e) => setNewVariable({ ...newVariable, type: e.target.value })}
                className="w-full px-2 py-1 border border-blue-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="string">String</option>
                <option value="number">Number</option>
                <option value="boolean">Boolean</option>
                <option value="object">Object</option>
                <option value="array">Array</option>
              </select>
              
              {newVariable.type === 'object' || newVariable.type === 'array' ? (
                <textarea
                  placeholder={newVariable.type === 'object' ? '{"key": "value"}' : '["item1", "item2"]'}
                  value={newVariable.value}
                  onChange={(e) => setNewVariable({ ...newVariable, value: e.target.value })}
                  rows={3}
                  className="w-full px-2 py-1 border border-blue-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono"
                />
              ) : (
                <input
                  type={newVariable.type === 'number' ? 'number' : 'text'}
                  placeholder={
                    newVariable.type === 'boolean' ? 'true or false' : 
                    newVariable.type === 'number' ? '123' : 'Variable value'
                  }
                  value={newVariable.value}
                  onChange={(e) => setNewVariable({ ...newVariable, value: e.target.value })}
                  className="w-full px-2 py-1 border border-blue-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              )}
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={handleAddVariable}
                className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
              >
                <Save className="h-3 w-3" />
                Add
              </button>
              <button
                onClick={() => setIsAddingVariable(false)}
                className="px-3 py-1 bg-gray-300 text-gray-700 text-sm rounded hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        )}

        {/* Variables List */}
        {Object.keys(variables).length === 0 && !isAddingVariable ? (
          <div className="text-center py-8 text-gray-500">
            <Database className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No variables defined</p>
            <p className="text-xs">Add variables to store workflow data</p>
          </div>
        ) : (
          Object.entries(variables).map(([key, value]) => {
            const type = getVariableType(value);
            const isEditing = editingVariable === key;
            
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-gray-200 rounded-lg p-3"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-gray-900 text-sm">{key}</span>
                      <span className="text-xs bg-gray-100 text-gray-600 px-1 rounded">
                        {type}
                      </span>
                    </div>
                    
                    {isEditing ? (
                      <div className="space-y-2">
                        {type === 'object' || type === 'array' ? (
                          <textarea
                            defaultValue={formatValue(value)}
                            rows={3}
                            className="w-full px-2 py-1 border border-gray-300 rounded text-xs font-mono focus:outline-none focus:ring-1 focus:ring-blue-500"
                            onBlur={(e) => {
                              try {
                                const newValue = JSON.parse(e.target.value);
                                handleUpdateVariable(key, newValue);
                              } catch (error) {
                                alert('Invalid JSON format');
                                setEditingVariable(null);
                              }
                            }}
                          />
                        ) : (
                          <input
                            type={type === 'number' ? 'number' : 'text'}
                            defaultValue={String(value)}
                            className="w-full px-2 py-1 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                            onBlur={(e) => {
                              let newValue: any = e.target.value;
                              if (type === 'number') {
                                newValue = parseFloat(newValue) || 0;
                              } else if (type === 'boolean') {
                                newValue = newValue.toLowerCase() === 'true';
                              }
                              handleUpdateVariable(key, newValue);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.currentTarget.blur();
                              }
                            }}
                          />
                        )}
                      </div>
                    ) : (
                      <div className="text-xs text-gray-600 font-mono bg-gray-50 p-2 rounded max-h-20 overflow-y-auto">
                        {formatValue(value)}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-1 ml-2">
                    <button
                      onClick={() => setEditingVariable(isEditing ? null : key)}
                      className="p-1 rounded hover:bg-gray-100 text-gray-600"
                      title="Edit variable"
                    >
                      <Edit3 className="h-3 w-3" />
                    </button>
                    <button
                      onClick={() => handleDeleteVariable(key)}
                      className="p-1 rounded hover:bg-red-100 text-red-600"
                      title="Delete variable"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </motion.div>
  );
}
