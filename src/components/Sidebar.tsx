import React from 'react';
import { navigationItems } from '../data/navigation';

export function Sidebar() {
  return (
    <aside className="backdrop-blur-sm box-border flex flex-col h-full justify-between break-words w-72 ml-0 my-0 p-2 rounded-none md:h-auto md:ml-1.5 md:my-1.5 md:rounded-md">
      <div className="relative box-border flex flex-col h-full break-words overflow-hidden -ml-4">
        <div className="box-border flex break-words px-1">
          <div className="box-border h-2.5 break-words w-[0%]"></div>
          <div className="relative items-center box-border hidden shrink-0 justify-start min-h-0 min-w-0 break-words m-3 md:flex md:min-h-[auto] md:min-w-[auto]">
            <div className="relative items-center box-border gap-x-1 flex h-5 min-h-0 min-w-0 break-words gap-y-1 md:min-h-[auto] md:min-w-[auto]">
              <img src="https://c.animaapp.com/me1ocy8pZ52qEn/assets/image-1.svg" alt="flowith" className="box-border h-5 max-w-full min-h-0 min-w-0 break-words md:min-h-[auto] md:min-w-[auto]" />
              <div className="box-border min-h-0 min-w-0 break-words text-nowrap overflow-hidden md:min-h-[auto] md:min-w-[auto]">
                <img src="https://c.animaapp.com/me1ocy8pZ52qEn/assets/tempFlowithName-BwK-QOcL.svg" alt="flowith" className="box-border h-5 max-w-full min-w-[71px] break-words text-nowrap w-[71px]" />
              </div>
            </div>
          </div>
        </div>
        <div className="relative box-border flex h-[calc(100%_-_50px)] break-words">
          <div className="absolute box-border flex flex-col h-full break-words w-full pl-4">
            <section className="box-border break-words my-2">
              {navigationItems.map((item) => (
                <button key={item.id} className={item.className}>
                  {item.badge && (
                    <div className="absolute bg-neutral-900/10 box-border break-words px-2 rounded-full right-8 top-1">
                      <span className="text-neutral-500 text-[11px] box-border tracking-[0.275px] break-words font-geist_mono">{item.badge}</span>
                    </div>
                  )}
                  <div className="box-border opacity-80 break-words">{item.label}</div>
                  <img src={item.icon} alt="Icon" className="box-border h-[15px] opacity-80 w-[15px]" />
                </button>
              ))}
            </section>
            <section className="box-border h-full break-words overflow-auto mt-4">
              <div className="box-border break-words overflow-hidden">
                <div className="box-border break-words"></div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </aside>
  );
}
