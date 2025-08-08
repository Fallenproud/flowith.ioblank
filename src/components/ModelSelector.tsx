import React from 'react';
import { modelOptions } from '../data/models';

export function ModelSelector() {
  return (
    <div className="box-border flex break-words text-nowrap">
      {modelOptions.map((model) => (
        <button key={model.id} type="button" className={model.className}>
          <span className={model.spanClassName}>
            <span className={model.iconContainerClassName}>
              <img src={model.icon} alt="Icon" className={model.iconClassName} />
            </span>
            {model.label && <span className="text-neutral-600 text-xs box-border block leading-4 break-words text-nowrap font-geist_mono">{model.label}</span>}
            {model.hasDropdown && (
              <img src="https://c.animaapp.com/me1ocy8pZ52qEn/assets/icon-11.svg" alt="Icon" className="text-neutral-500 box-border h-3.5 opacity-90 text-nowrap w-3.5" />
            )}
          </span>
          {model.description && <p className="text-xs box-border hidden leading-4 min-h-0 min-w-0 break-words text-nowrap md:block md:min-h-[auto] md:min-w-[auto]">{model.description}</p>}
          {model.endIcon && (
            <img src={model.endIcon} alt="Icon" className="box-border h-4 opacity-90 text-nowrap w-4" />
          )}
        </button>
      ))}
    </div>
  );
}
