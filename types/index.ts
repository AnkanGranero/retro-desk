export interface FolderItem {
  id: string;
  name: string;
  x: number;
  y: number;
}

export interface Position {
  x: number;
  y: number;
}

export interface TooltipState {
  visible: boolean;
  text: string;
  x: number;
  y: number;
}

export interface PopupState {
  visible: boolean;
  title: string;
  message: string;
}
