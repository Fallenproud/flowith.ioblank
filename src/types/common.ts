export interface ToggleProps {
  isEnabled: boolean;
  onToggle: () => void;
}

export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}
