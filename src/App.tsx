import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { MainContent } from './components/MainContent';
import { MobileHeader } from './components/MobileHeader';
import { WorkflowPlayground } from './components/workflow/WorkflowPlayground';
import { useWorkflowStore } from './stores/workflowStore';

export default function App() {
  const { loadNodeTemplates } = useWorkflowStore();

  useEffect(() => {
    // Initialize node templates on app start
    loadNodeTemplates();
  }, [loadNodeTemplates]);

  return (
    <div className="text-black text-base not-italic normal-nums font-normal accent-auto box-border block h-full tracking-[normal] leading-6 list-outside list-disc text-start indent-[0px] normal-case visible w-full border-separate font-helvetica_neue">
      <div className="box-border h-full w-full">
        <div className="relative text-neutral-800 bg-white box-border h-full min-h-[1000px] break-words w-full z-0 font-apple_system">
          <div className="box-border h-full break-words w-full p-0 md:p-2">
            <main className="bg-white bg-[radial-gradient(circle_at_center_top,rgba(0,0,0,0)_3200px,rgba(0,0,0,0)_4000px)] shadow-[rgb(255,255,255)_0px_0px_0px_0px,rgb(230,230,230)_0px_0px_0px_4px,rgba(0,0,0,0)_0px_0px_0px_0px] box-border flex flex-col h-full break-words w-full rounded-none md:rounded-md">
              <MobileHeader />
              <div className="relative box-border flex h-full break-words w-full overflow-auto">
                <Sidebar />
                <MainContent />
              </div>
            </main>
          </div>
        </div>
      </div>
      <section aria-label="Notifications alt+T" className="box-border"></section>
      
      {/* Workflow Playground Modal */}
      <WorkflowPlayground />
    </div>
  );
}
