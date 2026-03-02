import { useEffect, useState } from "react";
import { fetchUsers } from "../services/api";
import { useNavigate } from "react-router-dom";
import {
  TextField,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Skeleton,
  Box,
  Avatar,
  Paper,
  Button,
} from "@mui/material";

export default function MainPage() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const userName = localStorage.getItem("userName");

  useEffect(() => {
    fetchUsers()
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load users. Please try again.");
        setLoading(false);
      });
  }, []);

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Container maxWidth="xl" sx={{ mt: 4 }}>
      <Paper
        sx={{
          p: 3,
          mb: 4,
          borderRadius: 3,
          background: "linear-gradient(90deg, #6C63FF, #8E8DFF)",
          color: "white",
        }}
      >
        <Typography variant="h5">
          Welcome, {userName || "User"} 👋
        </Typography>
        <Typography variant="body2">
          Explore the user directory below.
        </Typography>
      </Paper>

      <TextField
        label="Search users"
        fullWidth
        margin="normal"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Error State */}
      {error && (
        <Box sx={{ mt: 5, textAlign: "center" }}>
          <Typography color="error" gutterBottom>
            {error}
          </Typography>
          <Button
            variant="contained"
            onClick={() => window.location.reload()}
          >
            Retry
          </Button>
        </Box>
      )}

      {/* Loading State */}
      {!error && loading && (
        <Grid container spacing={3} sx={{ mt: 1 }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <Grid item xs={12} md={6} lg={4} key={i}>
              <Card>
                <CardContent>
                  <Skeleton variant="circular" width={40} height={40} />
                  <Skeleton variant="text" height={30} />
                  <Skeleton variant="text" height={20} width="80%" />
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Empty State */}
      {!error && !loading && filteredUsers.length === 0 && (
        <Box sx={{ mt: 5 }}>
          <Typography variant="h6" align="center">
            No users found 🔍
          </Typography>
        </Box>
      )}

      {/* Users Grid */}
      {!error && !loading && filteredUsers.length > 0 && (
        <Grid container spacing={3} sx={{ mt: 1 }}>
          {filteredUsers.map((user) => (
            <Grid item xs={12} md={6} lg={4} key={user.id}>
              <Card
                sx={{
                  cursor: "pointer",
                  transition: "0.3s",
                  borderRadius: 3,
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: 8,
                  },
                }}
                onClick={() => navigate(`/detail/${user.id}`)}
              >
                <CardContent>
                  <Box display="flex" alignItems="center" mb={2}>
                    <Avatar sx={{ mr: 2, bgcolor: "primary.main" }}>
                      {user.name.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="h6">
                        {user.name}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                      >
                        {user.email}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}