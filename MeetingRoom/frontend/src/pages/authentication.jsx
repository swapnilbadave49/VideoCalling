import * as React from 'react';
import {
  Avatar, Button, CssBaseline, TextField, Paper, Box, Grid,
  Typography, Snackbar, InputAdornment, IconButton, Tabs, Tab, Card, CardContent
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { AuthContext } from '../contexts/AuthContext';

const theme = createTheme();

export default function Authentication() {
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [name, setName] = React.useState('');
  const [error, setError] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [formState, setFormState] = React.useState(0); // 0: login, 1: register
  const [open, setOpen] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);

  const { handleRegister, handleLogin } = React.useContext(AuthContext);

  const handleAuth = async () => {
    try {
      if (!username || !password || (formState === 1 && !name)) {
        setError("All fields are required.");
        return;
      }

      if (formState === 0) {
        await handleLogin(username, password);
      } else {
        const result = await handleRegister(name, username, password);
        setUsername('');
        setPassword('');
        setName('');
        setMessage(result);
        setOpen(true);
        setError('');
        setFormState(0);
      }
    } catch (err) {
      console.log(err);
      const msg = err?.response?.data?.message || "Something went wrong";
      setError(msg);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Grid container justifyContent="center" alignItems="center" sx={{ minHeight: '100vh', background: '#f0f2f5' }}>
        <Grid item xs={11} sm={8} md={5} lg={4}>
          <Card elevation={10} sx={{ borderRadius: 3 }}>
            <CardContent>
              <Box display="flex" flexDirection="column" alignItems="center">
                <Avatar sx={{ m: 1, bgcolor: 'primary.main' }}>
                  <LockOutlinedIcon />
                </Avatar>
                <Typography component="h1" variant="h5" sx={{ mb: 2 }}>
                  {formState === 0 ? 'Welcome Back' : 'Create an Account'}
                </Typography>

                <Tabs
                  value={formState}
                  onChange={(e, newValue) => setFormState(newValue)}
                  variant="fullWidth"
                  sx={{ mb: 3 }}
                >
                  <Tab label="Login" />
                  <Tab label="Register" />
                </Tabs>

                <Box component="form" noValidate sx={{ width: '100%' }}>
                  {formState === 1 && (
                    <TextField
                      margin="normal"
                      required
                      fullWidth
                      label="Full Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  )}

                  <TextField
                    margin="normal"
                    required
                    fullWidth
                    label="Email or Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />

                  <TextField
                    margin="normal"
                    required
                    fullWidth
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />

                  {error && (
                    <Typography variant="body2" color="error" sx={{ mt: 1 }}>
                      {error}
                    </Typography>
                  )}

                  <Button
                    fullWidth
                    variant="contained"
                    sx={{ mt: 3, mb: 2, py: 1.2, fontWeight: 'bold' }}
                    onClick={handleAuth}
                  >
                    {formState === 0 ? 'Login' : 'Register'}
                  </Button>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Snackbar
        open={open}
        autoHideDuration={4000}
        onClose={() => setOpen(false)}
        message={message}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </ThemeProvider>
  );
}
