import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';
import { useWorkflowStore } from '../../stores/workflowStore';
import { WorkflowCanvasProvider, WorkflowCanvas } from './WorkflowCanvas';
import { NodePalette } from './NodePalette';
import { PropertiesPanel } from './panels/PropertiesPanel';
import { CodePanel } from './panels/CodePanel';
import { LogsPanel } from './panels/LogsPanel';
import { VariablesPanel } from './panels/VariablesPanel';
import { WorkflowToolbar } from './WorkflowToolbar';
import { 
  X, 
  Maximize2, 
  Minimize2,
  Settings,
  Code,
  FileText,
  Database
} from 'lucide-react';

export function WorkflowPlayground() {
  const { 
    isPlaygroundOpen, 
    togglePlayground, 
    activePanel, 
    setActivePanel,
    currentWorkflow 
  } = useWorkflowStore();
  const [isMaximized, setIsMaximized] = React.useState(false);

  if (!isPlaygroundOpen) return null;

  const panelButtons = [
    { id: 'properties', label: 'Properties', icon: Settings },
    { id: 'code', label: 'Code', icon: Code },
    { id: 'logs', label: 'Logs', icon: FileText },
    { id: 'variables', label: 'Variables', icon: Database },
  ] as const;

  const renderActivePanel = () => {
    switch (activePanel) {
      case 'properties':
        return <PropertiesPanel />;
      case 'code':
        return <CodePanel />;
      case 'logs':
        return <LogsPanel />;
      case 'variables':
        return <VariablesPanel />;
      default:
        return null;
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className={`fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 ${
          isMaximized ? 'p-0' : ''
        }`}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className={`bg-white rounded-lg shadow-2xl flex flex-col overflow-hidden ${
            isMaximized ? 'w-full h-full rounded-none' : 'w-[95vw] h-[90vh] max-w-7xl'
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-semibold text-gray-900">
                Workflow Playground
              </h2>
              {currentWorkflow && (
                <span className="text-sm text-gray-600 bg-white px-2 py-1 rounded">
                  {currentWorkflow.name}
                </span>
              )}
            </div>
            
            <div className="flex items-center gap-2">
              {/* Panel Toggle Buttons */}
              <div className="flex items-center gap-1 mr-4">
                {panelButtons.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setActivePanel(activePanel === id ? null : id)}
                    className={`p-2 rounded text-sm flex items-center gap-1 transition-colors ${
                      activePanel === id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                    title={label}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{label}</span>
                  </button>
                ))}
              </div>
              
              <button
                onClick={() => setIsMaximized(!isMaximized)}
                className="p-2 rounded hover:bg-gray-100 text-gray-600"
                title={isMaximized ? 'Restore' : 'Maximize'}
              >
                {isMaximized ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </button>
              
              <button
                onClick={togglePlayground}
                className="p-2 rounded hover:bg-gray-100 text-gray-600"
                title="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Toolbar */}
          <WorkflowToolbar />

          {/* Main Content */}
          <div className="flex-1 overflow-hidden">
            <WorkflowCanvasProvider>
              <PanelGroup direction="horizontal">
                {/* Node Palette */}
                <Panel defaultSize={20} minSize={15} maxSize={30}>
                  <NodePalette />
                </Panel>
                
                <PanelResizeHandle className="w-1 bg-gray-200 hover:bg-gray-300 transition-colors" />
                
                {/* Canvas */}
                <Panel defaultSize={activePanel ? 50 : 80} minSize={30}>
                  <WorkflowCanvas />
                </Panel>
                
                {/* Side Panel */}
                {activePanel && (
                  <>
                    <PanelResizeHandle className="w-1 bg-gray-200 hover:bg-gray-300 transition-colors" />
                    <Panel defaultSize={30} minSize={20} maxSize={40}>
                      {renderActivePanel()}
                    </Panel>
                  </>
                )}
              </PanelGroup>
            </WorkflowCanvasProvider>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
