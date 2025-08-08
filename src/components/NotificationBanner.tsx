import React from 'react';

export function NotificationBanner() {
  return (
    <section className="box-border shrink-0 break-words p-3">
      <div className="box-border break-words w-full border-neutral-500/10 border-b border-solid"></div>
      <button className="relative bg-transparent break-words text-center w-full p-0">
        <span className="text-blue-800/80 text-[11px] font-medium items-center bg-blue-700/10 shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.02)_0px_1px_2px_0px] box-border gap-x-1.5 flex shrink-0 h-fit justify-center tracking-[-0.275px] leading-4 break-words gap-y-1.5 text-nowrap w-full border border-neutral-200/50 mt-2 px-2.5 py-1 rounded-[4.5px] border-solid font-geist_mono">
          <p className="box-border leading-[11px] break-words text-ellipsis text-nowrap overflow-hidden">Flowith Now Open to ALL.</p>
        </span>
      </button>
    </section>
  );
}
