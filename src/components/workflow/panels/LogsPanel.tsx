import React from 'react';
import { motion } from 'framer-motion';
import { useWorkflowStore } from '../../../stores/workflowStore';
import { FileText, Info, AlertTriangle, XCircle, Bug, Trash2 } from 'lucide-react';

const logLevelIcons = {
  info: Info,
  warn: AlertTriangle,
  error: XCircle,
  debug: Bug,
};

const logLevelColors = {
  info: 'text-blue-600 bg-blue-50',
  warn: 'text-yellow-600 bg-yellow-50',
  error: 'text-red-600 bg-red-50',
  debug: 'text-gray-600 bg-gray-50',
};

export function LogsPanel() {
  const { executionContext } = useWorkflowStore();
  const [filter, setFilter] = React.useState<string>('all');

  const logs = executionContext?.logs || [];
  const filteredLogs = logs.filter(log => 
    filter === 'all' || log.level === filter
  );

  const logCounts = logs.reduce((acc, log) => {
    acc[log.level] = (acc[log.level] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const clearLogs = () => {
    // This would clear logs in the store
    console.log('Clear logs');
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
            <FileText className="h-5 w-5" />
            Execution Logs
          </h3>
          <button
            onClick={clearLogs}
            className="p-1 rounded hover:bg-gray-100 text-gray-600"
            title="Clear logs"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
        
        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-1">
          <button
            onClick={() => setFilter('all')}
            className={`px-2 py-1 text-xs rounded ${
              filter === 'all' 
                ? 'bg-blue-100 text-blue-700' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            All ({logs.length})
          </button>
          {Object.entries(logCounts).map(([level, count]) => {
            const Icon = logLevelIcons[level as keyof typeof logLevelIcons];
            return (
              <button
                key={level}
                onClick={() => setFilter(level)}
                className={`px-2 py-1 text-xs rounded flex items-center gap-1 ${
                  filter === level 
                    ? logLevelColors[level as keyof typeof logLevelColors]
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Icon className="h-3 w-3" />
                {level} ({count})
              </button>
            );
          })}
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {filteredLogs.length === 0 ? (
          <div className="p-4 text-center text-gray-500">
            <FileText className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No logs available</p>
            <p className="text-xs">Execute a workflow to see logs</p>
          </div>
        ) : (
          <div className="p-2 space-y-1">
            {filteredLogs.map((log) => {
              const Icon = logLevelIcons[log.level];
              const colorClass = logLevelColors[log.level];
              
              return (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white border border-gray-200 rounded p-2 text-xs"
                >
                  <div className="flex items-start gap-2">
                    <div className={`p-1 rounded ${colorClass}`}>
                      <Icon className="h-3 w-3" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-gray-900">
                          {log.level.toUpperCase()}
                        </span>
                        <span className="text-gray-500">
                          {new Date(log.timestamp).toLocaleTimeString()}
                        </span>
                        {log.nodeId && (
                          <span className="text-blue-600 bg-blue-50 px-1 rounded text-[10px]">
                            Node: {log.nodeId.slice(0, 8)}
                          </span>
                        )}
                      </div>
                      <div className="text-gray-700 break-words">
                        {log.message}
                      </div>
                      {log.data && (
                        <details className="mt-1">
                          <summary className="cursor-pointer text-gray-500 hover:text-gray-700">
                            Show data
                          </summary>
                          <pre className="mt-1 p-2 bg-gray-50 rounded text-[10px] overflow-x-auto">
                            {JSON.stringify(log.data, null, 2)}
                          </pre>
                        </details>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
}
