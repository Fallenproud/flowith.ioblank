import React, { useState } from 'react';
import { ChatInterface } from './ChatInterface';
import { NotificationBanner } from './NotificationBanner';
import { ExploreSection } from './ExploreSection';
import { WorkflowButton } from './WorkflowButton';

export function MainContent() {
  return (
    <div className="relative items-stretch box-border flex basis-[0%] flex-col grow justify-between break-words border border-neutral-200/70 overflow-hidden m-0 rounded-none border-solid md:m-1.5 md:rounded-md">
      <div className="relative content-start box-border flex flex-wrap h-full break-words w-full pt-10 pb-8 md:content-center md:pt-0">
        <div className="absolute box-border break-words z-0 inset-0">
          <div className="[mask-image:radial-gradient(600px,rgb(255,255,255),rgba(0,0,0,0))] box-border h-full break-words w-full">
            <img src="https://c.animaapp.com/me1ocy8pZ52qEn/assets/image-2.png" className="aspect-[auto_956_/_970] box-border h-[970px] max-w-full break-words w-[956px]" />
          </div>
        </div>
        <div className="relative box-border break-words w-full z-10">
          <div className="box-border break-words w-full">
            <div className="box-border max-w-[800px] break-words mx-auto px-4">
              <div className="box-border break-words text-left mb-1">
                <h1 className="text-transparent text-2xl bg-clip-text bg-[linear-gradient(to_right,rgb(23,23,23),rgb(82,82,82))] box-border tracking-[-0.6px] leading-8 break-words mb-2 font-geist_mono md:text-3xl md:tracking-[-0.75px] md:leading-9">Twilight creativity</h1>
                <p className="text-neutral-600 text-sm box-border tracking-[-0.35px] leading-5 break-words mb-4 font-geist_mono md:text-base md:tracking-[-0.4px] md:leading-6">What will you and your agents accomplish tonight?</p>
              </div>
              
              {/* Workflow Button */}
              <div className="flex justify-center mb-6">
                <WorkflowButton />
              </div>
              
              <ChatInterface />
              <div className="box-border break-words w-full overflow-hidden mt-2"></div>
            </div>
          </div>
        </div>
      </div>
      <NotificationBanner />
      <ExploreSection />
    </div>
  );
}
