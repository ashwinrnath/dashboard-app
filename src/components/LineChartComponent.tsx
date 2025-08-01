import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export interface LineChartComponentProps<T> {
  data: T[];
  xKey: keyof T;
  yKey: keyof T;
  stroke?: string;
  type?: "linear" | "monotone" | "step" | "basis";
}

function LineChartComponent<T extends Record<string, any>>({
  data,
  xKey,
  yKey,
  stroke = "#8884d8",
  type = "monotone",
}: LineChartComponentProps<T>) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <XAxis dataKey={xKey as string} />
        <YAxis />
        <Tooltip />
        <Line type={type} dataKey={yKey as string} stroke={stroke} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default LineChartComponent;
