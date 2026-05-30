export interface TimeEntry {
  date: string;
  start: string;
  end: string;
  pause: number;
  worked: number;
  gleit: number;
  target: number;
}

export interface CalculationResults {
  pause: number;
  worked: number;
  gleit: number;
}

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
  exiting: boolean;
}

export interface ConfirmState {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
}

export interface PauseRule {
  id: string;
  thresholdMinutes: number; // От колко изработени минути се активира
  pauseMinutes: number;     // Колко минути пауза се добавят
}

