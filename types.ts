
export interface Task {
  id: string;
  text: string;
  isCompleted: boolean;
}

export enum FilterStatus {
  ALL = 'all',
  ACTIVE = 'active',
  COMPLETED = 'completed',
}
