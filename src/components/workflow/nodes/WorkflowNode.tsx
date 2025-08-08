import React from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { motion } from 'framer-motion';
import { 
  Play, 
  Square, 
  CheckCircle, 
  XCircle, 
  Clock,
  Code,
  Database,
  Zap,
  GitBranch,
  Settings
} from 'lucide-react';
import { WorkflowNode as WorkflowNodeType } from '../../../types/workflow';

interface WorkflowNodeData {
  label: string;
  description?: string;
  config?: Record<string, any>;
  code?: string;
  inputs?: Array<{
    id: string;
    name: string;
    type: string;
    required?: boolean;
    description?: string;
  }>;
  outputs?: Array<{
    id: string;
    name: string;
    type: string;
    required?: boolean;
    description?: string;
  }>;
  status?: 'idle' | 'running' | 'success' | 'error';
  error?: string;
  nodeType: WorkflowNodeType['type'];
  isSelected: boolean;
  isExecuting: boolean;
  executionStatus?: 'pending' | 'running' | 'completed' | 'failed' | 'skipped';
}

const nodeIcons = {
  input: Database,
  output: Zap,
  process: Code,
  decision: GitBranch,
  api: Settings,
  transform: Code,
  condition: GitBranch,
  loop: Play,
  custom: Settings,
};

const nodeColors = {
  input: 'bg-blue-500',
  output: 'bg-green-500',
  process: 'bg-yellow-500',
  decision: 'bg-purple-500',
  api: 'bg-red-500',
  transform: 'bg-orange-500',
  condition: 'bg-indigo-500',
  loop: 'bg-pink-500',
  custom: 'bg-gray-500',
};

const statusColors = {
  pending: 'border-gray-300',
  running: 'border-blue-500 animate-pulse',
  completed: 'border-green-500',
  failed: 'border-red-500',
  skipped: 'border-yellow-500',
};

export function WorkflowNode({ data, selected }: NodeProps<WorkflowNodeData>) {
  const Icon = nodeIcons[data.nodeType] || Settings;
  const colorClass = nodeColors[data.nodeType] || 'bg-gray-500';
  const statusClass = data.executionStatus ? statusColors[data.executionStatus] : 'border-gray-300';

  const renderStatusIcon = () => {
    switch (data.executionStatus) {
      case 'running':
        return <Clock className="h-3 w-3 text-blue-500 animate-spin" />;
      case 'completed':
        return <CheckCircle className="h-3 w-3 text-green-500" />;
      case 'failed':
        return <XCircle className="h-3 w-3 text-red-500" />;
      case 'pending':
        return <Clock className="h-3 w-3 text-gray-400" />;
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.02 }}
      className={`
        relative bg-white rounded-lg shadow-lg border-2 min-w-[200px] max-w-[300px]
        ${selected ? 'border-blue-500' : statusClass}
        ${data.isExecuting ? 'ring-2 ring-blue-200' : ''}
      `}
    >
      {/* Input Handles */}
      {data.inputs?.map((input, index) => (
        <Handle
          key={input.id}
          type="target"
          position={Position.Left}
          id={input.id}
          style={{ 
            top: `${((index + 1) / (data.inputs!.length + 1)) * 100}%`,
            background: '#6b7280',
          }}
          className="w-3 h-3 border-2 border-white"
        />
      ))}

      {/* Output Handles */}
      {data.outputs?.map((output, index) => (
        <Handle
          key={output.id}
          type="source"
          position={Position.Right}
          id={output.id}
          style={{ 
            top: `${((index + 1) / (data.outputs!.length + 1)) * 100}%`,
            background: '#6b7280',
          }}
          className="w-3 h-3 border-2 border-white"
        />
      ))}

      {/* Header */}
      <div className={`${colorClass} text-white p-3 rounded-t-lg flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4" />
          <span className="font-medium text-sm">{data.label}</span>
        </div>
        {renderStatusIcon()}
      </div>

      {/* Content */}
      <div className="p-3">
        {data.description && (
          <p className="text-xs text-gray-600 mb-2">{data.description}</p>
        )}

        {/* Input/Output Labels */}
        <div className="flex justify-between text-xs text-gray-500">
          <div className="space-y-1">
            {data.inputs?.map((input) => (
              <div key={input.id} className="flex items-center gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                <span>{input.name}</span>
              </div>
            ))}
          </div>
          <div className="space-y-1 text-right">
            {data.outputs?.map((output) => (
              <div key={output.id} className="flex items-center gap-1 justify-end">
                <span>{output.name}</span>
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Error Display */}
        {data.error && (
          <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-xs text-red-600">
            {data.error}
          </div>
        )}

        {/* Configuration Preview */}
        {data.config && Object.keys(data.config).length > 0 && (
          <div className="mt-2 p-2 bg-gray-50 rounded text-xs">
            <div className="font-medium text-gray-700 mb-1">Config:</div>
            {Object.entries(data.config).slice(0, 2).map(([key, value]) => (
              <div key={key} className="text-gray-600">
                <span className="font-mono">{key}:</span> {String(value).slice(0, 20)}
                {String(value).length > 20 && '...'}
              </div>
            ))}
            {Object.keys(data.config).length > 2 && (
              <div className="text-gray-500">+{Object.keys(data.config).length - 2} more</div>
            )}
          </div>
        )}
      </div>

      {/* Execution Progress */}
      {data.isExecuting && (
        <div className="absolute inset-0 bg-blue-500 bg-opacity-10 rounded-lg flex items-center justify-center">
          <div className="bg-white rounded-full p-2 shadow-lg">
            <Play className="h-4 w-4 text-blue-500 animate-pulse" />
          </div>
        </div>
      )}
    </motion.div>
  );
}
