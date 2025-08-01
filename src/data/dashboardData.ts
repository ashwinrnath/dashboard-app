
export interface ChartDataItem {
  name: string;    
  value?: number;  
  uv?: number;    
  pv?: number;    
}


export const salesVsRevenue: ChartDataItem[] = [
  { name: "Jan", uv: 400, pv: 240, value: 400 },
  { name: "Feb", uv: 300, pv: 139, value: 300 },
  { name: "Mar", uv: 200, pv: 980, value: 200 },
  { name: "Apr", uv: 278, pv: 390, value: 278 },
];


export const timeVsWorkCompleted: ChartDataItem[] = [
  { name: "Week 1", uv: 10, value: 10 },
  { name: "Week 2", uv: 25, value: 25 },
  { name: "Week 3", uv: 45, value: 45 },
  { name: "Week 4", uv: 70, value: 70 },
];
