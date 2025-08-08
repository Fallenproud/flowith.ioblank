import React from 'react';

interface AgentModeToggleProps {
  isEnabled: boolean;
  onToggle: () => void;
}

export function AgentModeToggle({ isEnabled, onToggle }: AgentModeToggleProps) {
  return (
    <div 
      role="switch" 
      aria-label="AGENT MODE" 
      className="relative backdrop-blur-sm bg-[linear-gradient(to_right_top,rgba(229,229,229,0.3),rgba(245,245,245,0.2),rgba(212,212,212,0.3))] shadow-[rgb(255,255,255)_0px_0px_0px_0px,rgba(212,212,212,0.4)_0px_0px_0px_1px,rgba(0,0,0,0)_0px_0px_0px_0px] box-border break-words overflow-hidden rounded-xl"
      onClick={onToggle}
    >
      <div className="relative box-border break-words overflow-hidden">
        <img src="https://c.animaapp.com/me1ocy8pZ52qEn/assets/icon-6.svg" alt="Icon" className="absolute box-border hidden h-full w-full inset-0" />
        <div className="relative items-center box-border gap-x-2 flex break-words gap-y-2 z-10 p-1.5 rounded-xl">
          <span className="text-neutral-500 items-center bg-neutral-800/10 shadow-[rgb(255,255,255)_0px_0px_0px_0px,rgba(212,212,212,0.4)_0px_0px_0px_1px,rgba(0,0,0,0)_0px_0px_0px_0px] box-border flex h-6 justify-center break-words w-6 p-1.5 rounded-md">
            <img src="https://c.animaapp.com/me1ocy8pZ52qEn/assets/icon-7.svg" alt="Icon" className="box-border h-3.5 w-3.5" />
          </span>
          <span className="text-neutral-700 text-xs font-medium box-border block tracking-[0.3px] leading-4 break-words -mr-2 font-geist_mono">AGENT MODE</span>
          <span className="text-neutral-600 text-[10px] font-medium bg-neutral-300/30 box-border block tracking-[0.5px] leading-[15px] break-words uppercase ml-1.5 px-1.5 py-0.5 rounded-full font-geist_mono">{isEnabled ? 'On' : 'Off'}</span>
        </div>
      </div>
    </div>
  );
}
