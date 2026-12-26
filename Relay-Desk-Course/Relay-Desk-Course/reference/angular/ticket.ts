export type Priority = 'normal' | 'high';
export type Status = 'new' | 'active' | 'resolved';
export type Actor = 'Mira' | 'Leo' | 'Tess';
export interface CreateTicket {
  title: string;
  priority: Priority;
  tags: readonly string[];
}
export interface Ticket extends CreateTicket {
  id: string;
  version: number;
  status: Status;
  owner: Actor | null;
  note: string | null;
  createdAt: string;
}
export type Command =
  | {action:'take'}
  | {action:'resolve'; note:string}
  | {action:'reopen'}
  | ({action:'edit'} & CreateTicket);
export interface Page {
  items: readonly Ticket[];
  total: number;
  counts: Record<Status,number>;
  rev: number;
}
export interface Hint { id:string; version:number; rev?:number }
