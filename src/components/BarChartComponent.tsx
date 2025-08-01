import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export interface BarChartComponentProps<T> {
  data: T[];
  xKey: keyof T;
  yKey: keyof T;
  color?: string;
}

function BarChartComponent<T extends Record<string, any>>({
  data,
  xKey,
  yKey,
  color = "#82ca9d",
}: BarChartComponentProps<T>) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <XAxis dataKey={xKey as string} />
        <YAxis />
        <Tooltip />
        <Bar dataKey={yKey as string} fill={color} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default BarChartComponent;
