export type DocStatus = 'Đã phê duyệt' | 'Chờ phê duyệt' | 'Bị từ chối';
export interface DocumentItem { id:number; code:string; name:string; category:string; department:string; owner:string; createdAt:string; updatedAt:string; status:DocStatus; size:string; version:string; type:string; }
export interface IntakeSession { token:string; stationName:string; expiresAt:string; status:string; }
