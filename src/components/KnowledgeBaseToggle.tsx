import React from 'react';

interface KnowledgeBaseToggleProps {
  isEnabled: boolean;
  onToggle: () => void;
}

export function KnowledgeBaseToggle({ isEnabled, onToggle }: KnowledgeBaseToggleProps) {
  return (
    <form className="box-border min-h-0 min-w-0 break-words md:min-h-[auto] md:min-w-[auto]">
      <div className="items-center box-border flex break-words">
        <label className="text-neutral-400 text-sm font-medium box-border block leading-5 opacity-50 break-words text-left pr-2.5 font-geist_mono">Knowledge Base</label>
        <button 
          type="button" 
          role="switch" 
          value={isEnabled ? "on" : "off"}
          className="relative items-center bg-neutral-400/20 shadow-[rgb(255,255,255)_0px_0px_0px_0px,rgba(163,163,163,0.3)_0px_0px_0px_1px,rgba(0,0,0,0)_0px_0px_0px_0px] flex h-5 opacity-50 break-words text-center w-10 p-0 rounded-full"
          onClick={onToggle}
        >
          <div className="bg-zinc-600/50 box-border h-[17px] break-words translate-x-0.5 w-[17px] rounded-full"></div>
        </button>
      </div>
    </form>
  );
}
