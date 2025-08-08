export interface NavigationItem {
  readonly id: string;
  readonly label: string;
  readonly icon: string;
  readonly className: string;
  readonly badge?: string;
}

export const navigationItems: NavigationItem[] = [
  {
    id: 'new-flow',
    label: 'New Flow',
    icon: "https://c.animaapp.com/me1ocy8pZ52qEn/assets/icon-2.svg",
    className: "text-neutral-900 text-sm font-medium items-center bg-zinc-50 shadow-[rgb(255,255,255)_0px_0px_0px_0px,rgb(245,245,245)_0px_0px_0px_2px,rgba(0,0,0,0)_0px_0px_0px_0px] gap-x-2 flex shrink-0 h-8 justify-between leading-5 break-words gap-y-2 text-left align-top w-full px-3 py-4 rounded-md"
  },
  {
    id: 'knowledge-garden',
    label: 'Knowledge Garden',
    icon: "https://c.animaapp.com/me1ocy8pZ52qEn/assets/icon-3.svg",
    className: "relative text-neutral-900 text-sm font-medium items-center bg-zinc-50/80 shadow-[rgb(255,255,255)_0px_0px_0px_0px,rgb(245,245,245)_0px_0px_0px_2px,rgba(0,0,0,0)_0px_0px_0px_0px] gap-x-2 flex shrink-0 h-8 justify-between leading-5 break-words gap-y-2 text-left align-top w-full mt-2 px-3 py-4 rounded-md"
  },
  {
    id: 'explore-more',
    label: 'Explore More',
    icon: "https://c.animaapp.com/me1ocy8pZ52qEn/assets/icon-4.svg",
    className: "relative text-neutral-900 text-sm font-medium items-center bg-zinc-50/80 shadow-[rgb(255,255,255)_0px_0px_0px_0px,rgb(245,245,245)_0px_0px_0px_2px,rgba(0,0,0,0)_0px_0px_0px_0px] gap-x-2 flex shrink-0 h-8 justify-between leading-5 break-words gap-y-2 text-left align-top w-full mt-2 px-3 py-4 rounded-md",
    badge: 'Popular'
  }
] as const;
