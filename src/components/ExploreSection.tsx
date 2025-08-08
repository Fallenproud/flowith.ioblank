import React from 'react';

export function ExploreSection() {
  return (
    <section className="box-border shrink-0 break-words">
      <div className="box-border break-words w-full px-3">
        <div className="items-center box-border flex justify-between break-words w-full">
          <div role="button" type="button" className="items-center box-border flex justify-center break-words w-full mb-1">
            <div className="relative text-sm font-medium items-center backdrop-blur-sm bg-neutral-100 shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(143,223,255,0.12)_0px_-8px_10px_0px_inset] box-border flex justify-center leading-5 break-words w-full mx-auto px-4 py-1.5 rounded-lg">
              <div className="[mask-image:linear-gradient(rgb(255,255,255)_0px,rgb(255,255,255)_0px),linear-gradient(rgb(255,255,255)_0px,rgb(255,255,255)_0px)] absolute bg-[linear-gradient(to_right,rgba(255,170,64,0.5),rgba(156,64,255,0.5),rgba(255,170,64,0.5))] bg-size-[300%_100%] box-border h-full [mask-clip:content-box,border-box] [mask-composite:subtract,subtract] [mask-mode:match-source,match-source] [mask-origin:content-box,border-box] [mask-repeat:repeat,repeat] [mask-size:auto,auto] break-words w-full [mask-position:0%,0%] p-[1.6px] rounded-lg inset-0"></div>
              <span className="text-transparent text-xs bg-clip-text bg-[linear-gradient(to_right,rgb(82,82,82),rgb(115,115,115),rgb(82,82,82))] bg-size-[300%_100%] box-border block tracking-[-0.3px] leading-4 break-words font-geist_mono">Sign In and Explore More</span>
            </div>
          </div>
          <button type="button" className="bg-transparent block break-words text-center ml-2 py-1.5 rounded-md">
            <img src="https://c.animaapp.com/me1ocy8pZ52qEn/assets/icon-5.svg" alt="Icon" className="text-neutral-500 box-border h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="box-border break-words w-full mt-4 mx-auto px-1 rounded-t-lg">
        <div className="relative box-border break-words w-full">
          <div className="items-center box-border flex justify-center break-words">
            <button className="relative bg-transparent bg-[linear-gradient(to_right_top,rgb(250,250,250),rgb(229,229,229))] block break-words text-center border border-gray-200/60 overflow-hidden p-0 rounded-full border-solid">
              <div className="items-center box-border gap-x-3 flex break-words gap-y-3 px-4 py-2.5">
                <div className="items-center bg-gray-100 box-border flex h-4 justify-center break-words w-4 border border-gray-200 rounded-bl rounded-br rounded-tl rounded-tr border-solid">
                  <img src="https://c.animaapp.com/me1ocy8pZ52qEn/assets/icon-14.svg" alt="Icon" className="text-gray-600 box-border h-2.5 w-2.5" />
                </div>
                <span className="text-gray-700 text-sm font-medium box-border block leading-5 break-words font-geist_mono">Explore agent mode cases</span>
                <div className="box-border break-words">
                  <img src="https://c.animaapp.com/me1ocy8pZ52qEn/assets/icon-15.svg" alt="Icon" className="text-gray-500 box-border h-4 w-4" />
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
