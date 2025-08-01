import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { ChartDataItem } from "../data/dashboardData";

interface DoughnutChartProps {
  data: ChartDataItem[];
  dataKey: string;
  colors?: string[];
  innerRadius?: number;
  outerRadius?: number;
  paddingAngle?: number;
}

const DoughnutChartComponent: React.FC<DoughnutChartProps> = ({
  data,
  dataKey,
  colors = ["#00C49F", "#FF8042"],
  innerRadius = 50,
  outerRadius = 80,
  paddingAngle = 5,
}) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          dataKey={dataKey}
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          paddingAngle={paddingAngle}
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

export default DoughnutChartComponent;
