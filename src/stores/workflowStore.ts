import { create } from 'zustand';
import { devtools, subscribeWithSelector } from 'zustand/middleware';
import { WorkflowDefinition, WorkflowNode, WorkflowEdge, ExecutionContext, NodeTemplate } from '../types/workflow';
import { v4 as uuidv4 } from 'uuid';

interface WorkflowStore {
  // Current workflow state
  currentWorkflow: WorkflowDefinition | null;
  workflows: WorkflowDefinition[];
  
  // Execution state
  executionContext: ExecutionContext | null;
  isExecuting: boolean;
  
  // UI state
  selectedNodes: string[];
  selectedEdges: string[];
  isPlaygroundOpen: boolean;
  activePanel: 'properties' | 'code' | 'logs' | 'variables' | null;
  
  // Node templates
  nodeTemplates: NodeTemplate[];
  
  // Actions
  createWorkflow: (name: string, description?: string) => void;
  loadWorkflow: (workflow: WorkflowDefinition) => void;
  saveWorkflow: () => void;
  updateWorkflow: (updates: Partial<WorkflowDefinition>) => void;
  
  // Node operations
  addNode: (node: Omit<WorkflowNode, 'id'>) => void;
  updateNode: (nodeId: string, updates: Partial<WorkflowNode>) => void;
  deleteNode: (nodeId: string) => void;
  duplicateNode: (nodeId: string) => void;
  
  // Edge operations
  addEdge: (edge: Omit<WorkflowEdge, 'id'>) => void;
  updateEdge: (edgeId: string, updates: Partial<WorkflowEdge>) => void;
  deleteEdge: (edgeId: string) => void;
  
  // Selection
  setSelectedNodes: (nodeIds: string[]) => void;
  setSelectedEdges: (edgeIds: string[]) => void;
  clearSelection: () => void;
  
  // Execution
  executeWorkflow: (variables?: Record<string, any>) => Promise<void>;
  stopExecution: () => void;
  
  // UI
  togglePlayground: () => void;
  setActivePanel: (panel: 'properties' | 'code' | 'logs' | 'variables' | null) => void;
  
  // Templates
  loadNodeTemplates: () => void;
  addNodeTemplate: (template: NodeTemplate) => void;
}

export const useWorkflowStore = create<WorkflowStore>()(
  devtools(
    subscribeWithSelector((set, get) => ({
      // Initial state
      currentWorkflow: null,
      workflows: [],
      executionContext: null,
      isExecuting: false,
      selectedNodes: [],
      selectedEdges: [],
      isPlaygroundOpen: false,
      activePanel: null,
      nodeTemplates: [],

      // Actions
      createWorkflow: (name: string, description?: string) => {
        const workflow: WorkflowDefinition = {
          id: uuidv4(),
          name,
          description,
          version: '1.0.0',
          nodes: [],
          edges: [],
          variables: {},
          settings: {
            autoSave: true,
            debugMode: false,
            executionTimeout: 30000,
          },
          metadata: {
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            tags: [],
          },
        };
        
        set((state) => ({
          currentWorkflow: workflow,
          workflows: [...state.workflows, workflow],
        }));
      },

      loadWorkflow: (workflow: WorkflowDefinition) => {
        set({ currentWorkflow: workflow });
      },

      saveWorkflow: () => {
        const { currentWorkflow, workflows } = get();
        if (!currentWorkflow) return;

        const updatedWorkflow = {
          ...currentWorkflow,
          metadata: {
            ...currentWorkflow.metadata,
            updatedAt: new Date().toISOString(),
          },
        };

        set((state) => ({
          currentWorkflow: updatedWorkflow,
          workflows: state.workflows.map((w) =>
            w.id === updatedWorkflow.id ? updatedWorkflow : w
          ),
        }));
      },

      updateWorkflow: (updates: Partial<WorkflowDefinition>) => {
        set((state) => ({
          currentWorkflow: state.currentWorkflow
            ? { ...state.currentWorkflow, ...updates }
            : null,
        }));
      },

      addNode: (node: Omit<WorkflowNode, 'id'>) => {
        const newNode: WorkflowNode = {
          ...node,
          id: uuidv4(),
        };

        set((state) => ({
          currentWorkflow: state.currentWorkflow
            ? {
                ...state.currentWorkflow,
                nodes: [...state.currentWorkflow.nodes, newNode],
              }
            : null,
        }));
      },

      updateNode: (nodeId: string, updates: Partial<WorkflowNode>) => {
        set((state) => ({
          currentWorkflow: state.currentWorkflow
            ? {
                ...state.currentWorkflow,
                nodes: state.currentWorkflow.nodes.map((node) =>
                  node.id === nodeId ? { ...node, ...updates } : node
                ),
              }
            : null,
        }));
      },

      deleteNode: (nodeId: string) => {
        set((state) => ({
          currentWorkflow: state.currentWorkflow
            ? {
                ...state.currentWorkflow,
                nodes: state.currentWorkflow.nodes.filter((node) => node.id !== nodeId),
                edges: state.currentWorkflow.edges.filter(
                  (edge) => edge.source !== nodeId && edge.target !== nodeId
                ),
              }
            : null,
          selectedNodes: state.selectedNodes.filter((id) => id !== nodeId),
        }));
      },

      duplicateNode: (nodeId: string) => {
        const { currentWorkflow } = get();
        if (!currentWorkflow) return;

        const originalNode = currentWorkflow.nodes.find((node) => node.id === nodeId);
        if (!originalNode) return;

        const duplicatedNode: WorkflowNode = {
          ...originalNode,
          id: uuidv4(),
          position: {
            x: originalNode.position.x + 50,
            y: originalNode.position.y + 50,
          },
          data: {
            ...originalNode.data,
            label: `${originalNode.data.label} (Copy)`,
          },
        };

        set((state) => ({
          currentWorkflow: state.currentWorkflow
            ? {
                ...state.currentWorkflow,
                nodes: [...state.currentWorkflow.nodes, duplicatedNode],
              }
            : null,
        }));
      },

      addEdge: (edge: Omit<WorkflowEdge, 'id'>) => {
        const newEdge: WorkflowEdge = {
          ...edge,
          id: uuidv4(),
        };

        set((state) => ({
          currentWorkflow: state.currentWorkflow
            ? {
                ...state.currentWorkflow,
                edges: [...state.currentWorkflow.edges, newEdge],
              }
            : null,
        }));
      },

      updateEdge: (edgeId: string, updates: Partial<WorkflowEdge>) => {
        set((state) => ({
          currentWorkflow: state.currentWorkflow
            ? {
                ...state.currentWorkflow,
                edges: state.currentWorkflow.edges.map((edge) =>
                  edge.id === edgeId ? { ...edge, ...updates } : edge
                ),
              }
            : null,
        }));
      },

      deleteEdge: (edgeId: string) => {
        set((state) => ({
          currentWorkflow: state.currentWorkflow
            ? {
                ...state.currentWorkflow,
                edges: state.currentWorkflow.edges.filter((edge) => edge.id !== edgeId),
              }
            : null,
          selectedEdges: state.selectedEdges.filter((id) => id !== edgeId),
        }));
      },

      setSelectedNodes: (nodeIds: string[]) => {
        set({ selectedNodes: nodeIds });
      },

      setSelectedEdges: (edgeIds: string[]) => {
        set({ selectedEdges: edgeIds });
      },

      clearSelection: () => {
        set({ selectedNodes: [], selectedEdges: [] });
      },

      executeWorkflow: async (variables?: Record<string, any>) => {
        const { currentWorkflow } = get();
        if (!currentWorkflow || get().isExecuting) return;

        const executionId = uuidv4();
        const executionContext: ExecutionContext = {
          workflowId: currentWorkflow.id,
          executionId,
          status: 'running',
          startTime: new Date().toISOString(),
          variables: { ...currentWorkflow.variables, ...variables },
          nodeStates: {},
          logs: [],
        };

        set({ isExecuting: true, executionContext });

        try {
          // Initialize node states
          currentWorkflow.nodes.forEach((node) => {
            executionContext.nodeStates[node.id] = { status: 'pending' };
          });

          // Simulate workflow execution
          await new Promise((resolve) => setTimeout(resolve, 2000));

          set((state) => ({
            isExecuting: false,
            executionContext: state.executionContext
              ? {
                  ...state.executionContext,
                  status: 'completed',
                  endTime: new Date().toISOString(),
                }
              : null,
          }));
        } catch (error) {
          set((state) => ({
            isExecuting: false,
            executionContext: state.executionContext
              ? {
                  ...state.executionContext,
                  status: 'failed',
                  endTime: new Date().toISOString(),
                }
              : null,
          }));
        }
      },

      stopExecution: () => {
        set((state) => ({
          isExecuting: false,
          executionContext: state.executionContext
            ? {
                ...state.executionContext,
                status: 'cancelled',
                endTime: new Date().toISOString(),
              }
            : null,
        }));
      },

      togglePlayground: () => {
        set((state) => ({ isPlaygroundOpen: !state.isPlaygroundOpen }));
      },

      setActivePanel: (panel: 'properties' | 'code' | 'logs' | 'variables' | null) => {
        set({ activePanel: panel });
      },

      loadNodeTemplates: () => {
        // Load default node templates
        const templates: NodeTemplate[] = [
          {
            id: 'input-text',
            name: 'Text Input',
            category: 'input',
            description: 'Accepts text input from user',
            icon: 'Type',
            color: '#3b82f6',
            defaultConfig: { placeholder: 'Enter text...' },
            inputs: [],
            outputs: [{ id: 'text', name: 'Text', type: 'string' }],
            codeTemplate: 'return { text: input.value };',
          },
          {
            id: 'output-display',
            name: 'Display Output',
            category: 'output',
            description: 'Displays the final result',
            icon: 'Monitor',
            color: '#10b981',
            defaultConfig: { format: 'text' },
            inputs: [{ id: 'data', name: 'Data', type: 'any' }],
            outputs: [],
            codeTemplate: 'console.log(input.data); return {};',
          },
          {
            id: 'transform-text',
            name: 'Text Transform',
            category: 'data',
            description: 'Transform text using JavaScript',
            icon: 'Code',
            color: '#f59e0b',
            defaultConfig: {},
            inputs: [{ id: 'text', name: 'Text', type: 'string' }],
            outputs: [{ id: 'result', name: 'Result', type: 'string' }],
            codeTemplate: 'return { result: input.text.toUpperCase() };',
          },
          {
            id: 'condition-if',
            name: 'If Condition',
            category: 'logic',
            description: 'Conditional branching logic',
            icon: 'GitBranch',
            color: '#8b5cf6',
            defaultConfig: { condition: 'input.value > 0' },
            inputs: [{ id: 'value', name: 'Value', type: 'any' }],
            outputs: [
              { id: 'true', name: 'True', type: 'any' },
              { id: 'false', name: 'False', type: 'any' },
            ],
            codeTemplate: 'const condition = input.value > 0; return condition ? { true: input.value } : { false: input.value };',
          },
        ];

        set({ nodeTemplates: templates });
      },

      addNodeTemplate: (template: NodeTemplate) => {
        set((state) => ({
          nodeTemplates: [...state.nodeTemplates, template],
        }));
      },
    })),
    { name: 'workflow-store' }
  )
);
