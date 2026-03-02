import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  TextField,
  Button,
  Typography,
  Container,
  Card,
  CardContent,
  Box,
  Avatar,
  InputAdornment,
} from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";
import PersonIcon from "@mui/icons-material/Person";
import PhoneIcon from "@mui/icons-material/Phone";
import { toast } from "react-toastify";
import { login } from "../services/auth";

export default function LoginPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

const handleLogin = () => {
  setError("");

  if (!phone) {
    setError("Phone number is required");
    return;
  }

  if (!phone.startsWith("+254")) {
    setError("Phone number must start with +254");
    return;
  }

  if (phone !== "+254712345678") {
    setError("Invalid phone number");
    return;
  }

  login({ name, phone });
  toast.success("Login successful!");
  navigate("/main");
};

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #6C63FF 0%, #3F3D56 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
      }}
    >
      <Container maxWidth="xs">
        <Card
          sx={{
            borderRadius: 4,
            boxShadow: 8,
          }}
        >
          <CardContent sx={{ textAlign: "center", p: 4 }}>
            <Avatar
              sx={{
                bgcolor: "primary.main",
                width: 60,
                height: 60,
                margin: "0 auto 16px",
              }}
            >
              <LockIcon />
            </Avatar>

            <Typography variant="h5" gutterBottom>
              Secure Login
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              gutterBottom
            >
              Enter your credentials to continue
            </Typography>

            <TextField
              label="Full Name"
              fullWidth
              margin="normal"
              value={name}
              onChange={(e) => setName(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonIcon />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              label="Phone Number"
              placeholder="+254712345678"
              fullWidth
              margin="normal"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PhoneIcon />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              label="Password"
              type="password"
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {error && (
              <Typography color="error" sx={{ mt: 1 }}>
                {error}
              </Typography>
            )}

            <Button
              variant="contained"
              fullWidth
              sx={{ mt: 3, borderRadius: 3 }}
              onClick={handleLogin}
            >
              Login
            </Button>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}