import React, { useState } from "react";
import {
  Box,
  Paper,
  IconButton,
  Drawer,
  FormControlLabel,
  Checkbox,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { Layouts, Responsive, WidthProvider } from "react-grid-layout";

import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";

import BarChartComponent from "../components/BarChartComponent";
import LineChartComponent from "../components/LineChartComponent";
import PieChartComponent from "../components/PieChartComponent";
import DoughnutChartComponent from "../components/DoughnutChartComponent";
import KPIComponent from "../components/KPIComponent";

const ResponsiveGridLayout = WidthProvider(Responsive);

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

const App: React.FC = () => {
  const [layouts, setLayouts] = useState<Layouts>(initialLayouts);
  const [sidebarOpen, setSidebarOpen] = useState(false);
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

  const handleLayoutChange = (_: any, allLayouts: Layouts) => {
    setLayouts(allLayouts);
  };

  const handleCheckboxChange = (value: string) => {
    setSelectedCards((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const chartComponents = [
    // <BarChartComponent />,
    // <LineChartComponent />,
    // <PieChartComponent />,
    // <DoughnutChartComponent />,
    // <KPIComponent title="Revenue" value="$42k" color="white" />,
    // <KPIComponent title="Users" value="1,200" color="white" />,
    // <PieChartComponent />,
    // <LineChartComponent />,
  ];

  return (
    <Box sx={{ p: 3, display: "flex" }}>
      {/* Main Grid Layout */}
      <Box sx={{ flexGrow: 1 }}>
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
        </ResponsiveGridLayout>
      </Box>

      <IconButton
        onClick={() => setSidebarOpen(true)}
        sx={{
          position: "fixed",
          right: 16,
          top: 16,
          bgcolor: "white",
          boxShadow: 2,
          zIndex: 1500,
        }}
      >
        <MenuIcon />
      </IconButton>

      <Drawer
        anchor="right"
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        PaperProps={{
          sx: { width: 250, p: 2, bgcolor: "#f5f5f5" },
        }}
      >
        <IconButton
          onClick={() => setSidebarOpen(false)}
          sx={{ alignSelf: "flex-end" }}
        >
          <CloseIcon />
        </IconButton>

        {Array.from({ length: 8 }, (_, i) => {
          const cardNumber = `${i + 1}`;
          return (
            <FormControlLabel
              key={cardNumber}
              control={
                <Checkbox
                  checked={selectedCards.includes(cardNumber)}
                  onChange={() => handleCheckboxChange(cardNumber)}
                />
              }
              label={`Card ${cardNumber}`}
            />
          );
        })}
      </Drawer>
    </Box>
  );
};

export default App;
