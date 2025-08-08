import React, { useState } from 'react';
import { AgentModeToggle } from './AgentModeToggle';
import { ModelSelector } from './ModelSelector';
import { KnowledgeBaseToggle } from './KnowledgeBaseToggle';

export function ChatInterface() {
  const [agentMode, setAgentMode] = useState(false);
  const [knowledgeBase, setKnowledgeBase] = useState(true);

  return (
    <div className="relative backdrop-blur-sm bg-white/50 shadow-[rgba(0,0,0,0)_0px_0px_0px_0px] box-border break-words z-[90] border border-neutral-200/50 p-2 rounded-2xl border-solid before:accent-auto before:bg-[linear-gradient(rgba(255,255,255,0.05),rgba(255,255,255,0.1))] before:box-border before:text-neutral-800 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:break-words before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:-z-10 before:rounded-2xl before:border-separate before:inset-0 before:font-apple_system">
      <div className="relative items-start bg-[linear-gradient(to_right_top,rgb(250,250,250),rgb(229,229,229))] box-border flex justify-between min-h-32 break-words w-full border border-neutral-300/50 overflow-hidden rounded-t-lg rounded-b-xl border-solid">
        <div className="box-border basis-[0%] grow min-h-24 break-words">
          <textarea 
            placeholder="Ask AI anything..." 
            className="text-sm bg-transparent box-border leading-5 min-h-24 outline-transparent outline-offset-2 outline outline-2 w-full pl-4 pr-0 py-4 font-geist_mono"
          ></textarea>
          <div className="items-center box-border gap-x-2 flex min-h-10 break-words gap-y-2 pl-2 pb-2"></div>
        </div>
        <div className="items-start box-border flex flex-col h-24 justify-between break-words p-2">
          <AgentModeToggle 
            isEnabled={agentMode}
            onToggle={() => setAgentMode(!agentMode)}
          />
        </div>
        <div className="absolute box-border gap-x-2 flex break-words gap-y-2 right-2 bottom-2">
          <div className="relative box-border break-words">
            <button className="text-neutral-400 text-sm font-medium items-center bg-neutral-100 gap-x-2 inline-flex shrink-0 h-8 justify-center leading-5 break-words gap-y-2 text-center align-top px-3 py-0 rounded-md">
              <img src="https://c.animaapp.com/me1ocy8pZ52qEn/assets/icon-8.svg" alt="Icon" className="box-border h-4 opacity-90 w-4" />
            </button>
          </div>
          <button className="text-stone-500 text-sm font-medium items-center bg-neutral-400/20 gap-x-2 flex shrink-0 h-8 justify-center leading-5 break-words gap-y-2 text-center align-top px-3 py-0 rounded-md">
            start
            <img src="https://c.animaapp.com/me1ocy8pZ52qEn/assets/icon-9.svg" alt="Icon" className="box-border h-3.5 opacity-90 w-3.5" />
          </button>
        </div>
      </div>
      <div className="relative box-border gap-x-2 flex flex-col break-words gap-y-2 translate-y-2 w-full z-[90]">
        <div className="items-center box-border block h-8 justify-between break-words w-full md:flex">
          <div className="box-border min-h-0 min-w-0 break-words text-nowrap mb-4 md:min-h-[auto] md:min-w-[auto] md:mb-0">
            <ModelSelector />
          </div>
        </div>
        <KnowledgeBaseToggle 
          isEnabled={knowledgeBase}
          onToggle={() => setKnowledgeBase(!knowledgeBase)}
        />
      </div>
    </div>
  );
}
