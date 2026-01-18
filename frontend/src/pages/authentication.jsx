import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import Alert from '@mui/material/Alert';
import Fade from '@mui/material/Fade';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Link from '@mui/material/Link';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Typography from '@mui/material/Typography';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { AuthContext } from '../contexts/AuthContext';
import { Snackbar } from '@mui/material';



// Custom corporate theme
const defaultTheme = createTheme({
    palette: {
        primary: { main: '#2563eb' },
        secondary: { main: '#64748b' },
        background: { default: '#f8fafc' }
    },
    typography: {
        fontFamily: ['Inter', 'Roboto', 'sans-serif'].join(','),
        button: { textTransform: 'none' }
    },
    shape: { borderRadius: 12 },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    transition: 'all 0.3s ease'
                }
            }
        }
    }
});

export default function Authentication() {

    

    const [username, setUsername] = React.useState();
    const [password, setPassword] = React.useState();
    const [name, setName] = React.useState();
    const [error, setError] = React.useState();
    const [message, setMessage] = React.useState();


    const [formState, setFormState] = React.useState(0);

    const [open, setOpen] = React.useState(false)


    const { handleRegister, handleLogin } = React.useContext(AuthContext);

    let handleAuth = async () => {
        try {
            if (formState === 0) {

                let result = await handleLogin(username, password)


            }
            if (formState === 1) {
                let result = await handleRegister(name, username, password);
                console.log(result);
                setUsername("");
                setMessage(result);
                setOpen(true);
                setError("")
                setFormState(0)
                setPassword("")
            }
        } catch (err) {

            console.log(err);
            let message = (err.response.data.message);
            setError(message);
        }
    }


    return (
        <ThemeProvider theme={defaultTheme}>
            <Grid container component="main" sx={{ height: '100vh' }}>
                <CssBaseline />
                <Grid
                    item
                    xs={false}
                    sm={4}
                    md={7}
                    sx={{
                        backgroundImage: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)',
                        backgroundRepeat: 'no-repeat',
                        backgroundColor: (t) =>
                            t.palette.mode === 'light' ? t.palette.grey[50] : t.palette.grey[900],
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                />
                <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6} square>
                    <Box
                        sx={{
                            my: 10,
                            mx: 6,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            maxWidth: 480
                        }}
                    >
                        <Avatar sx={{ m: 1, bgcolor: 'primary.main' }}>
                            <LockOutlinedIcon />
                        </Avatar>

                        <Typography variant="h4" sx={{ fontWeight: 600, mb: 3 }}>Welcome to Web Call</Typography>

                        <ButtonGroup variant="outlined" fullWidth size="large" sx={{ mb: 3, borderRadius: 2 }}>
                            <Button variant={formState === 0 ? "contained" : "outlined"} onClick={() => { setFormState(0) }}>Sign In</Button>
                            <Button variant={formState === 1 ? "contained" : "outlined"} onClick={() => { setFormState(1) }}>Sign Up</Button>
                        </ButtonGroup>

                        <Fade in={true} timeout={800}>
                            <Box component="form" noValidate sx={{ mt: 1, width: '100%' }}>
                                {formState === 1 ? <TextField
                                    margin="dense"
                                    required
                                    fullWidth
                                    variant="outlined"
                                    id="username"
                                    label="Full Name"
                                    name="username"
                                    value={name}
                                    autoFocus
                                    onChange={(e) => setName(e.target.value)}
                                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                                /> : <></>}

                                <TextField
                                    margin="dense"
                                    required
                                    fullWidth
                                    variant="outlined"
                                    id="username"
                                    label="Username"
                                    name="username"
                                    value={username}
                                    autoFocus
                                    onChange={(e) => setUsername(e.target.value)}
                                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}

                                />
                                <TextField
                                    margin="dense"
                                    required
                                    fullWidth
                                    variant="outlined"
                                    name="password"
                                    label="Password"
                                    value={password}
                                    type="password"
                                    onChange={(e) => setPassword(e.target.value)}

                                    id="password"
                                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                                />

                                {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}

                                <Button
                                    type="button"
                                    fullWidth
                                    variant="contained"
                                    size="large"
                                    sx={{ mt: 3, mb: 2, py: 1.5, borderRadius: 2, fontWeight: 600 }}
                                    disableElevation
                                    onClick={handleAuth}
                                >
                                    {formState === 0 ? "Login" : "Register"}
                                </Button>
                            </Box>
                        </Fade>
                    </Box>
                </Grid>
            </Grid>

            <Snackbar
                open={open}
                autoHideDuration={4000}
                onClose={() => setOpen(false)}
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
                ContentProps={{ sx: { borderRadius: 2, fontWeight: 500 } }}
                message={message}
            />

        </ThemeProvider>
    );
}