import React from 'react';
import { motion } from 'framer-motion';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { oneDark } from '@codemirror/theme-one-dark';
import { useWorkflowStore } from '../../../stores/workflowStore';
import { Code, Play, Save, RotateCcw } from 'lucide-react';

export function CodePanel() {
  const { selectedNodes, currentWorkflow, updateNode } = useWorkflowStore();
  const [isDarkMode, setIsDarkMode] = React.useState(false);

  if (selectedNodes.length !== 1) {
    return (
      <div className="p-4 text-center text-gray-500">
        <Code className="h-8 w-8 mx-auto mb-2 opacity-50" />
        <p className="text-sm">Select a single node to edit code</p>
      </div>
    );
  }

  const selectedNode = currentWorkflow?.nodes.find(node => node.id === selectedNodes[0]);
  if (!selectedNode) return null;

  const code = selectedNode.data.code || '';

  const handleCodeChange = (value: string) => {
    updateNode(selectedNode.id, {
      data: { ...selectedNode.data, code: value }
    });
  };

  const handleTestCode = () => {
    try {
      // Simple code validation
      new Function(code);
      alert('Code syntax is valid!');
    } catch (error) {
      alert(`Code error: ${error}`);
    }
  };

  const handleResetCode = () => {
    if (confirm('Reset code to default template?')) {
      // You would get the default template code here
      const defaultCode = `// Default code template
function execute(input, context) {
  // Your code here
  return { result: input };
}`;
      handleCodeChange(defaultCode);
    }
  };

  const defaultCode = code || `// Node: ${selectedNode.data.label}
// This function will be executed when the node runs
function execute(input, context) {
  // input: data from connected input nodes
  // context: workflow execution context
  
  // Your code here
  console.log('Node executing with input:', input);
  
  // Return output data
  return {
    result: input
  };
}`;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="h-full bg-white border-l border-gray-200 w-96 flex flex-col"
    >
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Code className="h-5 w-5" />
            Code Editor
          </h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-1 rounded hover:bg-gray-100 text-gray-600"
              title="Toggle theme"
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
        <p className="text-sm text-gray-600">{selectedNode.data.label}</p>
        
        <div className="flex items-center gap-2 mt-3">
          <button
            onClick={handleTestCode}
            className="flex items-center gap-1 px-3 py-1.5 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors"
          >
            <Play className="h-3 w-3" />
            Test
          </button>
          <button
            onClick={handleResetCode}
            className="flex items-center gap-1 px-3 py-1.5 bg-gray-500 text-white text-sm rounded hover:bg-gray-600 transition-colors"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        </div>
      </div>
      
      <div className="flex-1 overflow-hidden">
        <CodeMirror
          value={defaultCode}
          height="100%"
          extensions={[javascript({ jsx: true })]}
          theme={isDarkMode ? oneDark : undefined}
          onChange={handleCodeChange}
          basicSetup={{
            lineNumbers: true,
            foldGutter: true,
            dropCursor: false,
            allowMultipleSelections: false,
            indentOnInput: true,
            bracketMatching: true,
            closeBrackets: true,
            autocompletion: true,
            highlightSelectionMatches: false,
          }}
          className="text-sm"
        />
      </div>
      
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <div className="text-xs text-gray-600 space-y-1">
          <div><strong>Available variables:</strong></div>
          <div>• <code>input</code> - Data from connected nodes</div>
          <div>• <code>context</code> - Workflow execution context</div>
          <div>• <code>console</code> - For logging output</div>
        </div>
      </div>
    </motion.div>
  );
}
