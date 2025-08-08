import React from 'react';
import { motion } from 'framer-motion';
import { useWorkflowStore } from '../../stores/workflowStore';
import { NodeTemplate } from '../../types/workflow';
import { 
  Database, 
  Zap, 
  Code, 
  GitBranch, 
  Settings,
  Plus,
  Search
} from 'lucide-react';

const categoryIcons = {
  input: Database,
  output: Zap,
  logic: GitBranch,
  data: Code,
  ai: Settings,
  integration: Settings,
  utility: Settings,
};

const categoryColors = {
  input: 'bg-blue-100 text-blue-700 border-blue-200',
  output: 'bg-green-100 text-green-700 border-green-200',
  logic: 'bg-purple-100 text-purple-700 border-purple-200',
  data: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  ai: 'bg-red-100 text-red-700 border-red-200',
  integration: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  utility: 'bg-gray-100 text-gray-700 border-gray-200',
};

export function NodePalette() {
  const { nodeTemplates, addNode } = useWorkflowStore();
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState<string | null>(null);

  const categories = Array.from(new Set(nodeTemplates.map(template => template.category)));
  
  const filteredTemplates = nodeTemplates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddNode = (template: NodeTemplate) => {
    const position = {
      x: Math.random() * 400 + 100,
      y: Math.random() * 400 + 100,
    };

    addNode({
      type: template.id.includes('input') ? 'input' : 
            template.id.includes('output') ? 'output' :
            template.id.includes('condition') ? 'decision' : 'process',
      position,
      data: {
        label: template.name,
        description: template.description,
        config: template.defaultConfig,
        inputs: template.inputs,
        outputs: template.outputs,
        code: template.codeTemplate,
      },
    });
  };

  const onDragStart = (event: React.DragEvent, template: NodeTemplate) => {
    event.dataTransfer.setData('application/reactflow', template.id);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Node Palette</h2>
        
        {/* Search */}
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search nodes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-1">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-2 py-1 text-xs rounded-full border ${
              !selectedCategory 
                ? 'bg-blue-100 text-blue-700 border-blue-200' 
                : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200'
            }`}
          >
            All
          </button>
          {categories.map(category => {
            const Icon = categoryIcons[category as keyof typeof categoryIcons];
            const colorClass = categoryColors[category as keyof typeof categoryColors];
            
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category === selectedCategory ? null : category)}
                className={`px-2 py-1 text-xs rounded-full border flex items-center gap-1 ${
                  selectedCategory === category 
                    ? colorClass 
                    : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200'
                }`}
              >
                <Icon className="h-3 w-3" />
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Node List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {filteredTemplates.map((template) => {
          const Icon = categoryIcons[template.category as keyof typeof categoryIcons];
          
          return (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white border border-gray-200 rounded-lg p-3 cursor-pointer hover:shadow-md transition-shadow"
              draggable
              onDragStart={(e) => onDragStart(e, template)}
              onClick={() => handleAddNode(template)}
            >
              <div className="flex items-start gap-3">
                <div 
                  className="p-2 rounded-lg flex-shrink-0"
                  style={{ backgroundColor: template.color + '20', color: template.color }}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm text-gray-900 mb-1">{template.name}</h3>
                  <p className="text-xs text-gray-600 mb-2">{template.description}</p>
                  
                  {/* Input/Output indicators */}
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    {template.inputs.length > 0 && (
                      <span className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                        {template.inputs.length} in
                      </span>
                    )}
                    {template.outputs.length > 0 && (
                      <span className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                        {template.outputs.length} out
                      </span>
                    )}
                  </div>
                </div>
                <Plus className="h-4 w-4 text-gray-400 flex-shrink-0" />
              </div>
            </motion.div>
          );
        })}
        
        {filteredTemplates.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <Search className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No nodes found</p>
            <p className="text-xs">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
