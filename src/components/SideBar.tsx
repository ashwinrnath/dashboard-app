import {
  Drawer,
  Divider,
  IconButton,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import { styled, useTheme } from "@mui/material/styles";

const drawerWidth = 240;

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
  justifyContent: "flex-start",
}));

interface SidebarProps {
  open: boolean;
  selectedCards: string[];
  onClose: () => void;
  onToggleCard: (value: string) => void;
}

export default function Sidebar({
  open,
  selectedCards,
  onClose,
  onToggleCard,
}: SidebarProps) {
  const theme = useTheme();

  return (
    <Drawer
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
        },
      }}
      variant="persistent"
      anchor="right"
      open={open}
    >
      <DrawerHeader>
        <IconButton onClick={onClose}>
          {theme.direction === "rtl" ? (
            <ChevronLeftIcon />
          ) : (
            <ChevronRightIcon />
          )}
        </IconButton>
      </DrawerHeader>
      <Divider />
      {Array.from({ length: 8 }, (_, i) => {
        const cardNumber = `${i + 1}`;
        return (
          <FormControlLabel
            key={cardNumber}
            control={
              <Checkbox
                checked={selectedCards.includes(cardNumber)}
                onChange={() => onToggleCard(cardNumber)}
              />
            }
            label={`Card ${cardNumber}`}
          />
        );
      })}
    </Drawer>
  );
}
