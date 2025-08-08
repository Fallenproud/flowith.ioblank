import React, { useCallback, useRef, useEffect } from 'react';
import ReactFlow, {
  Node,
  Edge,
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  MiniMap,
  Background,
  BackgroundVariant,
  Connection,
  ReactFlowProvider,
  ReactFlowInstance,
  NodeTypes,
  EdgeTypes,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useWorkflowStore } from '../../stores/workflowStore';
import { WorkflowNode as CustomWorkflowNode } from './nodes/WorkflowNode';
import { CustomEdge } from './edges/CustomEdge';
import { NodeToolbar } from './NodeToolbar';
import { motion } from 'framer-motion';

const nodeTypes: NodeTypes = {
  workflowNode: CustomWorkflowNode,
};

const edgeTypes: EdgeTypes = {
  custom: CustomEdge,
};

export function WorkflowCanvas() {
  const {
    currentWorkflow,
    selectedNodes,
    selectedEdges,
    updateNode,
    addEdge: addWorkflowEdge,
    setSelectedNodes,
    setSelectedEdges,
    clearSelection,
    isExecuting,
    executionContext,
  } = useWorkflowStore();

  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] = React.useState<ReactFlowInstance | null>(null);

  // Convert workflow nodes/edges to ReactFlow format
  const nodes: Node[] = currentWorkflow?.nodes.map((node) => ({
    id: node.id,
    type: 'workflowNode',
    position: node.position,
    data: {
      ...node.data,
      nodeType: node.type,
      isSelected: selectedNodes.includes(node.id),
      isExecuting: isExecuting && executionContext?.nodeStates[node.id]?.status === 'running',
      executionStatus: executionContext?.nodeStates[node.id]?.status,
    },
    selected: selectedNodes.includes(node.id),
    style: node.style,
  })) || [];

  const edges: Edge[] = currentWorkflow?.edges.map((edge) => ({
    id: edge.id,
    source: edge.source,
    target: edge.target,
    sourceHandle: edge.sourceHandle,
    targetHandle: edge.targetHandle,
    type: edge.type || 'custom',
    animated: edge.animated || isExecuting,
    style: edge.style,
    data: edge.data,
    selected: selectedEdges.includes(edge.id),
  })) || [];

  const [localNodes, setNodes, onNodesChange] = useNodesState(nodes);
  const [localEdges, setEdges, onEdgesChange] = useEdgesState(edges);

  // Sync with store
  useEffect(() => {
    setNodes(nodes);
  }, [currentWorkflow?.nodes, selectedNodes, isExecuting, executionContext, setNodes]);

  useEffect(() => {
    setEdges(edges);
  }, [currentWorkflow?.edges, selectedEdges, isExecuting, setEdges]);

  const onConnect = useCallback(
    (params: Connection) => {
      if (params.source && params.target) {
        addWorkflowEdge({
          source: params.source,
          target: params.target,
          sourceHandle: params.sourceHandle || undefined,
          targetHandle: params.targetHandle || undefined,
          type: 'custom',
          animated: false,
        });
      }
    },
    [addWorkflowEdge]
  );

  const onNodeDragStop = useCallback(
    (event: React.MouseEvent, node: Node) => {
      updateNode(node.id, { position: node.position });
    },
    [updateNode]
  );

  const onSelectionChange = useCallback(
    ({ nodes: selectedNodes, edges: selectedEdges }: { nodes: Node[]; edges: Edge[] }) => {
      setSelectedNodes(selectedNodes.map((node) => node.id));
      setSelectedEdges(selectedEdges.map((edge) => edge.id));
    },
    [setSelectedNodes, setSelectedEdges]
  );

  const onPaneClick = useCallback(() => {
    clearSelection();
  }, [clearSelection]);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current?.getBoundingClientRect();
      const type = event.dataTransfer.getData('application/reactflow');

      if (typeof type === 'undefined' || !type || !reactFlowInstance || !reactFlowBounds) {
        return;
      }

      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      // This would be handled by the node palette component
      console.log('Drop node:', type, 'at position:', position);
    },
    [reactFlowInstance]
  );

  if (!currentWorkflow) {
    return (
      <div className="flex items-center justify-center h-full bg-gray-50">
        <div className="text-center">
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Workflow Selected</h3>
          <p className="text-gray-500">Create or select a workflow to get started</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-full w-full relative"
      ref={reactFlowWrapper}
    >
      <ReactFlow
        nodes={localNodes}
        edges={localEdges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeDragStop={onNodeDragStop}
        onSelectionChange={onSelectionChange}
        onPaneClick={onPaneClick}
        onDragOver={onDragOver}
        onDrop={onDrop}
        onInit={setReactFlowInstance}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        attributionPosition="bottom-left"
        className="bg-gray-50"
      >
        <Controls className="bg-white shadow-lg border border-gray-200 rounded-lg" />
        <MiniMap
          className="bg-white shadow-lg border border-gray-200 rounded-lg"
          nodeColor={(node) => {
            switch (node.data?.nodeType) {
              case 'input': return '#3b82f6';
              case 'output': return '#10b981';
              case 'process': return '#f59e0b';
              case 'decision': return '#8b5cf6';
              case 'api': return '#ef4444';
              default: return '#6b7280';
            }
          }}
        />
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#e5e7eb" />
      </ReactFlow>
      
      {selectedNodes.length > 0 && <NodeToolbar />}
      
      {isExecuting && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2">
          <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
          <span className="text-sm font-medium">Executing Workflow...</span>
        </div>
      )}
    </motion.div>
  );
}

export function WorkflowCanvasProvider({ children }: { children: React.ReactNode }) {
  return (
    <ReactFlowProvider>
      {children}
    </ReactFlowProvider>
  );
}
