export interface WorkflowNode {
  id: string;
  type: 'input' | 'output' | 'process' | 'decision' | 'api' | 'transform' | 'condition' | 'loop' | 'custom';
  position: { x: number; y: number };
  data: {
    label: string;
    description?: string;
    config?: Record<string, any>;
    code?: string;
    inputs?: WorkflowPort[];
    outputs?: WorkflowPort[];
    status?: 'idle' | 'running' | 'success' | 'error';
    error?: string;
  };
  style?: Record<string, any>;
};

export interface WorkflowPort {
  id: string;
  name: string;
  type: 'string' | 'number' | 'boolean' | 'object' | 'array' | 'any';
  required?: boolean;
  description?: string;
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  targetHandle?: string;
  type?: 'default' | 'smoothstep' | 'step' | 'straight';
  animated?: boolean;
  style?: Record<string, any>;
  data?: {
    condition?: string;
    transform?: string;
  };
}

export interface WorkflowDefinition {
  id: string;
  name: string;
  description?: string;
  version: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  variables?: Record<string, any>;
  settings?: {
    autoSave?: boolean;
    debugMode?: boolean;
    executionTimeout?: number;
  };
  metadata?: {
    createdAt: string;
    updatedAt: string;
    author?: string;
    tags?: string[];
  };
}

export interface ExecutionContext {
  workflowId: string;
  executionId: string;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'cancelled';
  startTime: string;
  endTime?: string;
  variables: Record<string, any>;
  nodeStates: Record<string, {
    status: 'pending' | 'running' | 'completed' | 'failed' | 'skipped';
    input?: any;
    output?: any;
    error?: string;
    startTime?: string;
    endTime?: string;
  }>;
  logs: ExecutionLog[];
}

export interface ExecutionLog {
  id: string;
  timestamp: string;
  level: 'info' | 'warn' | 'error' | 'debug';
  nodeId?: string;
  message: string;
  data?: any;
}

export interface NodeTemplate {
  id: string;
  name: string;
  category: 'input' | 'output' | 'logic' | 'data' | 'ai' | 'integration' | 'utility';
  description: string;
  icon: string;
  color: string;
  defaultConfig: Record<string, any>;
  inputs: WorkflowPort[];
  outputs: WorkflowPort[];
  codeTemplate?: string;
  documentation?: string;
}
