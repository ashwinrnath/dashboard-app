import { useState } from "react";
import Sidebar from "./components/SideBar";
import BarChartComponent from "./components/BarChartComponent";
import LineChartComponent from "./components/LineChartComponent";
import PieChartComponent from "./components/PieChartComponent";
import DoughnutChartComponent from "./components/DoughnutChartComponent";
import KPIComponent from "./components/KPIComponent";
import { sampleData1 } from "./data/sampleData1";
import { sampleData2 } from "./data/sampleData2";
import { sampleData3, DoughnutColours } from "./data/sampleData3";
import { sampleData4 } from "./data/sampleData4";

import { styled } from "@mui/material/styles";
import {
  Box,
  AppBar as MuiAppBar,
  Toolbar,
  CssBaseline,
  IconButton,
  Typography,
  Paper,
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
    { i: "5", x: 2, y: 3, w: 2, h: 3 },
    { i: "6", x: 4, y: 3, w: 2, h: 3 },
    { i: "7", x: 0, y: 6, w: 3, h: 3 },
    { i: "8", x: 3, y: 6, w: 3, h: 3 },
  ],
};

const colors = [
  "#b4b535",
  "#ab3c28",
  "#1c335f",
  "#455f1c",
  "#3b1c5f",
  "#1c5f43",
  "#000000",
  "#f10000",
];

export default function App() {
  const [open, setOpen] = useState(false);
  const [layouts, setLayouts] = useState<Layouts>(initialLayouts);
  const [selectedCards, setSelectedCards] = useState<string[]>([
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
  ]);

  const handleDrawerOpen = () => setOpen(true);
  const handleDrawerClose = () => setOpen(false);

  const handleCheckboxChange = (value: string) => {
    setSelectedCards((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const handleLayoutChange = (currentLayout: any, allLayouts: Layouts) => {
    setLayouts(allLayouts);

    console.log(
      "Grid Coordinates:",
      currentLayout.map(
        (item: any, index: number) =>
          `${index}: [${item.x}, ${item.y}, ${item.w}, ${item.h}]`
      )
    );
  };

  const chartComponents = [
    <BarChartComponent
      data={sampleData4}
      xKey="name"
      yKey="uv"
      color="#8884d8"
    />,
    <BarChartComponent
      data={sampleData2}
      xKey="name"
      yKey="uv"
      color="#8884d8"
    />,
    <LineChartComponent
      data={sampleData4}
      xKey="name"
      yKey="uv"
      stroke="#ff7300"
      type="linear"
    />,
    // <PieChartComponent />,
    <DoughnutChartComponent
      data={sampleData3}
      dataKey="value"
      colors={DoughnutColours}
      innerRadius={60}
      outerRadius={90}
      paddingAngle={3}
    />,
    <KPIComponent title="Test 1" value="42k" color="white" />,
    <KPIComponent title="Test 2" value="42k" color="white" />,
    // <KPIComponent title="Test 2" value="1,200" color="white" />,
    // <PieChartComponent />,
    // <LineChartComponent />,
  ];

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
        {/* <ResponsiveGridLayout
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
          onResize={(layout, oldItem, newItem) => {
            if (newItem.w <= 1 && newItem.h <= 2) {
              setFlashCard(newItem.i);
              setTimeout(() => setFlashCard(null), 200);
            }
          }}
        >
          {Array.from({ length: 8 }, (_, i) => {
            const cardNumber = `${i + 1}`;
            if (!selectedCards.includes(cardNumber)) return null;

            return (
              <Paper
                key={cardNumber}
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
                <Typography
                  variant="subtitle1"
                  sx={{ mb: 1, fontWeight: "bold" }}
                >
                  {cardNumber}
                </Typography>
                {chartComponents[i]}
              </Paper>
            );
          })}
        </ResponsiveGridLayout> */}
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
          {Array.from({ length: 8 }, (_, i) => {
            const cardNumber = `${i + 1}`;
            if (!selectedCards.includes(cardNumber)) return null;

            const cardLayout = layouts.lg.find((l) => l.i === cardNumber);
            const isMinSize = cardLayout?.w === 1 && cardLayout?.h === 2;

            return (
              <div
                key={cardNumber}
                // data-grid={{
                //   ...cardLayout,
                //   resizeHandles: isMinSize ? [] : ["se"],
                // }}
              >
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
                  <Typography
                    variant="subtitle1"
                    sx={{ mb: 1, fontWeight: "bold" }}
                  >
                    {cardNumber}
                  </Typography>
                  {chartComponents[i]}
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
