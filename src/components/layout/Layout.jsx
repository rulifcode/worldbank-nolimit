import { Box } from "@mui/material";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

const SIDEBAR_WIDTH = 280;

export default function Layout({ children, mode, onToggleColorMode }) {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      <Sidebar width={SIDEBAR_WIDTH} />

      <Box
        sx={{
          minHeight: "100vh",
          ml: { xs: 0, lg: `${SIDEBAR_WIDTH}px` },
          transition: "margin 180ms ease",
        }}
      >
        <Topbar mode={mode} onToggleColorMode={onToggleColorMode} />

        <Box
          component="main"
          sx={{
            width: "100%",
            px: { xs: 2, sm: 3, md: 4 },
            py: { xs: 3, md: 4 },
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}
