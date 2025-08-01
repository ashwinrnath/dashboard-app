import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { ChartDataItem } from "../data/dashboardData";

interface PieChartProps {
  data: ChartDataItem[];
  dataKey: string;
  colors?: string[];
}

const PieChartComponent: React.FC<PieChartProps> = ({
  data,
  dataKey,
  colors = ["#8884d8", "#82ca9d", "#ffc658"],
}) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          dataKey={dataKey}
          cx="50%"
          cy="50%"
          outerRadius={80}
          label
        >
          {data.map((_, index) => (
            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default PieChartComponent;
