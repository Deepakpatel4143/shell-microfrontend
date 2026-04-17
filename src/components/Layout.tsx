import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Container,
  IconButton,
  Button,
} from "@mui/material";
import {
  Menu as MenuIcon,
  AccountCircle,
  Brightness4,
  Brightness7,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useSharedStore } from "../stores/sharedStore";
import { THEMES } from "../constants";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const { theme, toggleTheme, user } = useSharedStore();

  const handleDashboardClick = () => {
    navigate("/dashboard");
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>

          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Main Application
          </Typography>

          <Button color="inherit" onClick={handleDashboardClick} sx={{ mr: 2 }}>
            Dashboard
          </Button>

          <IconButton color="inherit" onClick={toggleTheme}>
            {theme === THEMES.DARK ? <Brightness7 /> : <Brightness4 />}
          </IconButton>

          <IconButton
            size="large"
            aria-label="account of current user"
            color="inherit"
          >
            <AccountCircle />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        {children}
      </Container>
    </Box>
  );
};
