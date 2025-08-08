export interface ModelOption {
  readonly id: string;
  readonly label?: string;
  readonly description?: string;
  readonly icon: string;
  readonly endIcon?: string;
  readonly className: string;
  readonly spanClassName: string;
  readonly iconContainerClassName: string;
  readonly iconClassName: string;
  readonly hasDropdown?: boolean;
}

export const modelOptions: ModelOption[] = [
  {
    id: 'regular',
    label: 'Regular',
    icon: "https://c.animaapp.com/me1ocy8pZ52qEn/assets/icon-10.svg",
    className: "text-gray-950/60 text-sm font-medium items-center bg-neutral-200 gap-x-1.5 flex shrink-0 h-8 justify-center leading-5 break-words gap-y-1.5 text-center text-nowrap align-top mr-2 px-2.5 py-0 rounded-xl",
    spanClassName: "items-center box-border gap-x-1.5 flex break-words gap-y-1.5 text-nowrap",
    iconContainerClassName: "items-center box-border flex h-4 justify-center break-words text-nowrap w-4",
    iconClassName: "box-border h-4 opacity-90 text-nowrap w-4",
    hasDropdown: true
  },
  {
    id: 'deepseek-v3',
    description: 'DeepSeek V3',
    icon: "https://c.animaapp.com/me1ocy8pZ52qEn/assets/icon-12.svg",
    endIcon: "https://c.animaapp.com/me1ocy8pZ52qEn/assets/icon-13.svg",
    className: "text-gray-950/60 text-sm font-medium items-center bg-neutral-200 gap-x-1 flex shrink-0 h-8 justify-center leading-5 break-words gap-y-1 text-center text-nowrap align-top px-3 py-0 rounded-xl",
    spanClassName: "text-xs items-center aspect-square box-border flex h-4 justify-center leading-4 break-words text-nowrap w-4",
    iconContainerClassName: "text-black items-center box-border flex shrink-0 h-4 justify-center break-words text-nowrap w-4",
    iconClassName: "box-border shrink-0 h-full leading-3 opacity-90 text-nowrap w-full"
  }
] as const;
