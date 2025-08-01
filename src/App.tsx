import { useState } from "react";
import Sidebar from "./components/SideBar";
import BarChartComponent from "./components/BarChartComponent";
import LineChartComponent from "./components/LineChartComponent";
import PieChartComponent from "./components/PieChartComponent";
import DoughnutChartComponent from "./components/DoughnutChartComponent";
import KPIComponent from "./components/KPIComponent";

import {
  salesVsRevenue,
  timeVsWorkCompleted,
  ChartDataItem,
} from "./data/dashboardData";

import { styled } from "@mui/material/styles";
import {
  Box,
  AppBar as MuiAppBar,
  Toolbar,
  CssBaseline,
  IconButton,
  Typography,
  Paper,
  Select,
  MenuItem,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

import { Layouts, Responsive, WidthProvider } from "react-grid-layout";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";

const drawerWidth = 240;
const ResponsiveGridLayout = WidthProvider(Responsive);

const Main = styled("main", { shouldForwardProp: (prop) => prop !== "open" })<{
  open?: boolean;
}>(({ theme, open }) => ({
  flexGrow: 1,
  padding: theme.spacing(3),
  transition: theme.transitions.create("margin", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  marginRight: -drawerWidth,
  ...(open && {
    transition: theme.transitions.create("margin", {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen,
    }),
    marginRight: 0,
  }),
}));

interface AppBarProps {
  open?: boolean;
}

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})<AppBarProps>(({ theme, open }) => ({
  transition: theme.transitions.create(["margin", "width"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(["margin", "width"], {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen,
    }),
    marginRight: drawerWidth,
  }),
}));

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
  justifyContent: "flex-start",
}));

const initialLayouts: Layouts = {
  lg: [
    { i: "1", x: 0, y: 0, w: 2, h: 3 },
    { i: "2", x: 2, y: 0, w: 2, h: 3 },
    { i: "3", x: 4, y: 0, w: 2, h: 3 },
    { i: "4", x: 0, y: 3, w: 2, h: 3 },
  ],
};

const colors = ["#b4b535", "#ab3c28", "#1c335f", "#455f1c"];
type ChartType = "bar" | "line" | "pie" | "doughnut" | "kpi";

const cardDataSets: {
  title: string;
  data: ChartDataItem[];
  allowedCharts: ChartType[];
}[] = [
  {
    title: "Sales vs Revenue",
    data: salesVsRevenue,
    allowedCharts: ["bar", "line", "pie", "doughnut"],
  },
  {
    title: "Time vs Work Completed",
    data: timeVsWorkCompleted,
    allowedCharts: ["bar", "line"],
  },
  {
    title: "Sales Pie View",
    data: salesVsRevenue,
    allowedCharts: ["pie", "doughnut"],
  },
  { title: "KPI Card", data: [], allowedCharts: ["kpi"] },
];

export default function App() {
  const [open, setOpen] = useState(false);
  const [layouts, setLayouts] = useState<Layouts>(initialLayouts);
  const [selectedCards, setSelectedCards] = useState<string[]>([
    "1",
    "2",
    "3",
    "4",
  ]);

  const [chartTypes, setChartTypes] = useState<Record<string, ChartType>>({
    "1": "bar",
    "2": "line",
    "3": "pie",
    "4": "kpi",
  });

  const handleDrawerOpen = () => setOpen(true);
  const handleDrawerClose = () => setOpen(false);

  const handleCheckboxChange = (value: string) => {
    setSelectedCards((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const handleLayoutChange = (_currentLayout: any, allLayouts: Layouts) => {
    setLayouts(allLayouts);
  };

  const renderChart = (
    cardNumber: string,
    type: ChartType,
    data: ChartDataItem[]
  ) => {
    switch (type) {
      case "bar":
        return (
          <BarChartComponent
            data={data}
            xKey="name"
            yKey="uv"
            color="#82ca9d"
          />
        );
      case "line":
        return (
          <LineChartComponent
            data={data}
            xKey="name"
            yKey="uv"
            stroke="#ff7300"
            type="linear"
          />
        );
      case "pie":
        return <PieChartComponent data={data} dataKey="value" />;
      case "doughnut":
        return (
          <DoughnutChartComponent
            data={data}
            dataKey="value"
            colors={["#00C49F", "#FF8042"]}
            innerRadius={50}
            outerRadius={80}
          />
        );
      case "kpi":
        return (
          <KPIComponent
            title={`Card ${cardNumber}`}
            value="42k"
            color="white"
          />
        );
      default:
        return null;
    }
  };

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar position="fixed" open={open}>
        <Toolbar>
          <Typography variant="h6" noWrap sx={{ flexGrow: 1 }} component="div">
            Persistent Drawer Dashboard
          </Typography>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="end"
            onClick={handleDrawerOpen}
            sx={{ ...(open && { display: "none" }) }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Main open={open}>
        <DrawerHeader />
        <ResponsiveGridLayout
          className="layout"
          layouts={layouts}
          breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
          cols={{ lg: 6, md: 6, sm: 6, xs: 4, xxs: 2 }}
          rowHeight={100}
          margin={[20, 20]}
          containerPadding={[20, 20]}
          isResizable
          isDraggable
          compactType="vertical"
          onLayoutChange={handleLayoutChange}
        >
          {Array.from({ length: 4 }, (_, i) => {
            const cardNumber = `${i + 1}`;
            if (!selectedCards.includes(cardNumber)) return null;

            const cardInfo = cardDataSets[i];
            const currentType = chartTypes[cardNumber];

            return (
              <div key={cardNumber}>
                <Paper
                  sx={{
                    p: 2,
                    bgcolor: colors[i],
                    color: "white",
                    borderRadius: 2,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    height: "100%",
                    boxSizing: "border-box",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      width: "100%",
                      marginBottom: 8,
                    }}
                  >
                    <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                      {cardInfo.title}
                    </Typography>
                    <Select
                      value={currentType}
                      onChange={(e) =>
                        setChartTypes({
                          ...chartTypes,
                          [cardNumber]: e.target.value as ChartType,
                        })
                      }
                      size="small"
                      sx={{
                        backgroundColor: "white",
                        color: "black",
                        borderRadius: 1,
                        height: 30,
                      }}
                    >
                      {cardInfo.allowedCharts.map((type) => (
                        <MenuItem key={type} value={type}>
                          {type.charAt(0).toUpperCase() + type.slice(1)}
                        </MenuItem>
                      ))}
                    </Select>
                  </div>
                  <div style={{ width: "100%", height: "90%" }}>
                    {renderChart(cardNumber, currentType, cardInfo.data)}
                  </div>
                </Paper>
              </div>
            );
          })}
        </ResponsiveGridLayout>
      </Main>

      <Sidebar
        open={open}
        selectedCards={selectedCards}
        onClose={handleDrawerClose}
        onToggleCard={handleCheckboxChange}
      />
    </Box>
  );
}
