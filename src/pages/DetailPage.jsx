import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchUserById } from "../services/api";
import {
  Container,
  Typography,
  CircularProgress,
  Button,
  Card,
  CardContent,
  Avatar,
  Box,
  Grid,
  Divider,
} from "@mui/material";

export default function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserById(id)
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading)
    return (
      <Container sx={{ mt: 5 }}>
        <CircularProgress />
      </Container>
    );

  if (!user)
    return (
      <Container sx={{ mt: 5 }}>
        <Typography>User not found</Typography>
      </Container>
    );

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Card sx={{ borderRadius: 4, boxShadow: 6 }}>
        <CardContent>
          <Box display="flex" alignItems="center" mb={3}>
            <Avatar
              sx={{
                width: 70,
                height: 70,
                mr: 3,
                bgcolor: "primary.main",
              }}
            >
              {user.name.charAt(0)}
            </Avatar>

            <Box>
              <Typography variant="h5">
                {user.name}
              </Typography>
              <Typography color="text.secondary">
                @{user.username}
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ mb: 3 }} />

          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="body1">
                📧 Email: {user.email}
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography variant="body1">
                📞 Phone: {user.phone}
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography variant="body1">
                🌐 Website: {user.website}
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography variant="body1">
                🏢 Company: {user.company?.name}
              </Typography>
            </Grid>
          </Grid>

          <Box mt={4}>
            <Button
              variant="contained"
              onClick={() => navigate("/main")}
            >
              Back to Users
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}