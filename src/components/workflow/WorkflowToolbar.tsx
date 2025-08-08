import React from 'react';
import { useWorkflowStore } from '../../stores/workflowStore';
import { 
  Play, 
  Square, 
  Save, 
  Download, 
  Upload, 
  Undo, 
  Redo,
  Settings,
  Zap,
  Eye,
  EyeOff
} from 'lucide-react';

export function WorkflowToolbar() {
  const { 
    currentWorkflow,
    isExecuting,
    executeWorkflow,
    stopExecution,
    saveWorkflow
  } = useWorkflowStore();

  const [showGrid, setShowGrid] = React.useState(true);
  const [autoSave, setAutoSave] = React.useState(true);

  const handleExecute = () => {
    if (isExecuting) {
      stopExecution();
    } else {
      executeWorkflow();
    }
  };

  const handleSave = () => {
    saveWorkflow();
    // Show success message
  };

  const handleExport = () => {
    if (!currentWorkflow) return;
    
    const dataStr = JSON.stringify(currentWorkflow, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `${currentWorkflow.name.replace(/\s+/g, '_')}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const workflow = JSON.parse(e.target?.result as string);
            // Load workflow logic would go here
            console.log('Import workflow:', workflow);
          } catch (error) {
            alert('Invalid workflow file');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  return (
    <div className="flex items-center justify-between p-3 border-b border-gray-200 bg-gray-50">
      {/* Left side - Execution controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={handleExecute}
          disabled={!currentWorkflow}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
            isExecuting
              ? 'bg-red-500 hover:bg-red-600 text-white'
              : 'bg-green-500 hover:bg-green-600 text-white disabled:bg-gray-300 disabled:text-gray-500'
          }`}
        >
          {isExecuting ? (
            <>
              <Square className="h-4 w-4" />
              Stop
            </>
          ) : (
            <>
              <Play className="h-4 w-4" />
              Execute
            </>
          )}
        </button>
        
        {isExecuting && (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-green-500 border-t-transparent"></div>
            <span>Running...</span>
          </div>
        )}
      </div>

      {/* Center - Workflow info */}
      <div className="flex items-center gap-4 text-sm text-gray-600">
        {currentWorkflow && (
          <>
            <span>{currentWorkflow.nodes.length} nodes</span>
            <span>{currentWorkflow.edges.length} connections</span>
            <span>v{currentWorkflow.version}</span>
          </>
        )}
      </div>

      {/* Right side - File operations and settings */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 mr-2">
          <button
            onClick={() => setShowGrid(!showGrid)}
            className={`p-2 rounded hover:bg-gray-100 ${showGrid ? 'text-blue-600' : 'text-gray-400'}`}
            title="Toggle grid"
          >
            {showGrid ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          </button>
          
          <button
            onClick={() => setAutoSave(!autoSave)}
            className={`p-2 rounded hover:bg-gray-100 ${autoSave ? 'text-green-600' : 'text-gray-400'}`}
            title="Auto-save"
          >
            <Zap className="h-4 w-4" />
          </button>
        </div>
        
        <div className="w-px h-6 bg-gray-300"></div>
        
        <button
          onClick={handleSave}
          disabled={!currentWorkflow}
          className="flex items-center gap-1 px-3 py-2 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-300 disabled:text-gray-500"
        >
          <Save className="h-4 w-4" />
          Save
        </button>
        
        <button
          onClick={handleExport}
          disabled={!currentWorkflow}
          className="p-2 rounded hover:bg-gray-100 text-gray-600 disabled:text-gray-400"
          title="Export workflow"
        >
          <Download className="h-4 w-4" />
        </button>
        
        <button
          onClick={handleImport}
          className="p-2 rounded hover:bg-gray-100 text-gray-600"
          title="Import workflow"
        >
          <Upload className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
