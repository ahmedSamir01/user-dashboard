import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  Button,
  Container,
  IconButton,
} from "@mui/material";
import { Logout, Dashboard, Person } from "@mui/icons-material";
import { useAppDispatch } from "../store/hooks";
import { logout } from "../store/slices/authSlice";

const Layout: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            User Management Dashboard
          </Typography>
          <Button
            color="inherit"
            startIcon={<Dashboard />}
            onClick={() => navigate("/dashboard")}
            sx={{
              paddingInline: "2rem",
              backgroundColor: isActive("/dashboard")
                ? "rgba(255,255,255,0.2)"
                : "transparent",
            }}
          >
            Dashboard
          </Button>
          <Button
            color="inherit"
            startIcon={<Person />}
            onClick={() => navigate("/profile")}
            sx={{
              ml: 2,
              backgroundColor: isActive("/profile")
                ? "rgba(255,255,255,0.2)"
                : "transparent",
            }}
          >
            Profile
          </Button>
          <IconButton color="inherit" onClick={handleLogout} sx={{ ml: 2 }}>
            <Logout />
          </IconButton>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4, flexGrow: 1 }}>
        <Outlet />
      </Container>
    </Box>
  );
};

export default Layout;
