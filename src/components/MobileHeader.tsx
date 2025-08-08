import React from 'react';

export function MobileHeader() {
  return (
    <div className="sticky items-center backdrop-blur bg-neutral-200/50 box-border flex h-10 justify-center min-h-[auto] min-w-[auto] break-words w-full z-50 px-3 py-2 top-0 md:hidden md:min-h-0 md:min-w-0">
      <div className="box-border min-h-[auto] min-w-[auto] break-words md:min-h-0 md:min-w-0">
        <a href="/" className="box-border break-words">
          <div className="relative items-center box-border gap-x-1 flex h-4 opacity-80 break-words gap-y-1">
            <img src="https://c.animaapp.com/me1ocy8pZ52qEn/assets/image-1.svg" alt="flowith" className="box-border h-4 max-w-full min-h-[auto] min-w-[auto] break-words md:min-h-0 md:min-w-0" />
            <div className="box-border min-h-[auto] min-w-[auto] break-words text-nowrap overflow-hidden md:min-h-0 md:min-w-0">
              <img src="https://c.animaapp.com/me1ocy8pZ52qEn/assets/tempFlowithName-BwK-QOcL.svg" alt="flowith" className="box-border h-4 max-w-full min-w-[71px] break-words text-nowrap w-[71px]" />
            </div>
          </div>
        </a>
      </div>
      <button className="absolute text-neutral-500 text-sm font-medium items-center aspect-square bg-transparent gap-x-2 flex shrink-0 h-full justify-center leading-5 break-words gap-y-2 text-center align-top px-3 py-0 right-0">
        <img src="https://c.animaapp.com/me1ocy8pZ52qEn/assets/icon-1.svg" alt="Icon" className="box-border h-[15px] opacity-90 w-5" />
      </button>
    </div>
  );
}
