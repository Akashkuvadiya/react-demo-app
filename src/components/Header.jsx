import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import LogoutIcon from "@mui/icons-material/Logout";
import { isLoggedIn, logout } from "../services/auth";
import { toast } from "react-toastify";

export default function Header({ darkMode, setDarkMode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const logged = isLoggedIn();

  const handleLogout = () => {
    logout();
    toast.info("Logged out");
    navigate("/");
  };

  // Optional: hide header on login page
  const hideHeader = location.pathname === "/";
  if (hideHeader) return null;

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography sx={{ flexGrow: 1 }} variant="h6">
          React Demo App
        </Typography>

        <IconButton color="inherit" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>

        {logged && (
          <Button
            color="inherit"
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
          >
            Logout
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
}