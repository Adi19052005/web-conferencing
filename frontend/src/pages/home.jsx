import React, { useContext, useState } from 'react'
import withAuth from '../utils/withAuth'
import { useNavigate } from 'react-router-dom'
import "../App.css";
import { Button, IconButton, TextField, AppBar, Toolbar, Typography, Container, Box, Stack } from '@mui/material';
import RestoreIcon from '@mui/icons-material/Restore';
import { AuthContext } from '../contexts/AuthContext';

function HomeComponent() {


    let navigate = useNavigate();
    const [meetingCode, setMeetingCode] = useState("");


    const {addToUserHistory} = useContext(AuthContext);
    let handleJoinVideoCall = async () => {
        await addToUserHistory(meetingCode)
        navigate(`/${meetingCode}`)
    }

    return (
        <>

            <AppBar position="static" elevation={0} sx={{ backgroundColor: 'var(--background-paper)', boxShadow: 'var(--shadow-sm)', borderBottom: '1px solid var(--border-color)' }}>
                <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography sx={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary-main)' }}>Web Call</Typography>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <IconButton onClick={() => navigate('/history')} sx={{ '&:hover': { backgroundColor: 'rgba(30, 58, 138, 0.08)', transform: 'scale(1.05)' }, transition: 'all var(--transition-base)' }}>
                            <RestoreIcon />
                        </IconButton>
                        <Typography sx={{ color: 'var(--text-secondary)', mr: 2 }}>History</Typography>

                        <Button variant="outlined" onClick={() => { localStorage.removeItem("token"); navigate('/auth') }} sx={{ borderColor: 'var(--border-color)', '&:hover': { borderColor: 'var(--primary-main)', backgroundColor: 'rgba(37,99,235,0.06)', transform: 'scale(1.02)' }, transition: 'all var(--transition-base)' }}>Logout</Button>
                    </Box>
                </Toolbar>
            </AppBar>

            <Container maxWidth="lg">
                <Box className="meetContainer" sx={{ animation: 'fadeInUp 0.8s ease-out', py: 6 }}>
                    <Box className="leftPanel">
                        <Box>
                            <Typography variant="h3" sx={{ fontWeight: 700, color: 'var(--text-primary)', mb: 3 }}>Connect with Your Team Seamlessly</Typography>
                            <Typography variant="body1" sx={{ color: 'var(--text-secondary)', mb: 4 }}>Enter a meeting code to join an existing meeting or create one to invite teammates.</Typography>

                            <Stack direction={{ xs: 'column', sm: 'row' }} gap={2}>
                                <TextField onChange={e => setMeetingCode(e.target.value)} id="meeting-code" label="Meeting Code" variant="outlined" sx={{ minWidth: '350px', '& .MuiOutlinedInput-root': { borderRadius: '12px' }, '& .MuiOutlinedInput-root.Mui-focused': { boxShadow: '0 0 0 4px rgba(37, 99, 235, 0.06)' }, transition: 'all var(--transition-base)' }} />

                                <Button onClick={handleJoinVideoCall} variant='contained' size='large' sx={{ backgroundColor: 'var(--primary-main)', padding: '12px 32px', borderRadius: '12px', fontSize: '1rem', fontWeight: 600, '&:hover': { backgroundColor: 'var(--primary-dark)', transform: 'translateY(-2px)', boxShadow: 'var(--shadow-lg)' }, transition: 'all var(--transition-base)' }}>Join</Button>
                            </Stack>
                        </Box>
                    </Box>

                    <Box className='rightPanel' sx={{ display: 'flex', alignItems: 'center' }}>
                        <img srcSet='/logo3.png' alt="" style={{ maxHeight: '65vh', objectFit: 'contain' }} />
                    </Box>
                </Box>
            </Container>
        </>
    )
}

export default withAuth(HomeComponent);