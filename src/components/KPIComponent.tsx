import { Box, Typography } from "@mui/material";

const KPIComponent = ({
  title,
  value,
  color,
}: {
  title: string;
  value: string;
  color: string;
}) => {
  return (
    <Box sx={{ textAlign: "center", color }}>
      <Typography variant="h6">{title}</Typography>
      <Typography variant="h4">{value}</Typography>
    </Box>
  );
};

export default KPIComponent;
