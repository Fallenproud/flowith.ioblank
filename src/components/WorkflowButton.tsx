import React from 'react';
import { useWorkflowStore } from '../stores/workflowStore';
import { Workflow } from 'lucide-react';

export function WorkflowButton() {
  const { togglePlayground, loadNodeTemplates } = useWorkflowStore();

  const handleOpenWorkflow = () => {
    loadNodeTemplates();
    togglePlayground();
  };

  return (
    <button
      onClick={handleOpenWorkflow}
      className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors shadow-lg"
    >
      <Workflow className="h-4 w-4" />
      <span className="font-medium">Open Workflow</span>
    </button>
  );
}
