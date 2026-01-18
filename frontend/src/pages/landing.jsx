import React from 'react'
import "../App.css"
import { Link, useNavigate } from 'react-router-dom'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos'

export default function LandingPage() {

    const router = useNavigate();

    return (
        <div className='landingPageContainer'>
            <AppBar position="static" elevation={0} color="transparent">
                <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBlock: '2rem' }}>
                    <Typography variant="h5" sx={{ fontWeight: 600, letterSpacing: '-0.5px', color: 'var(--text-primary)' }}>
                        Web Call
                    </Typography>

                    <Box className='navlist' sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                        <Button variant="text" onClick={() => router('/aljk23')} sx={{ transition: 'all .25s' }}>Join as Guest</Button>
                        <Button variant="text" onClick={() => router('/auth')} sx={{ transition: 'all .25s' }}>Register</Button>
                        <Button variant="contained" onClick={() => router('/auth')} sx={{ backgroundColor: 'var(--primary-main)', '&:hover': { backgroundColor: 'var(--primary-dark)' }, color: '#fff' }}>Login</Button>
                    </Box>
                </Toolbar>
            </AppBar>

            <Container maxWidth="lg">
                <div className="landingMainContainer">
                    <Grid container spacing={4} alignItems="center">
                        <Grid item xs={12} md={6}>
                            <Box sx={{ maxWidth: 600 }}>
                                <Typography variant="h2" sx={{ fontWeight: 700, lineHeight: 1.3, letterSpacing: '-1px', mb: 2 }}>
                                    <Box component="span" sx={{ color: 'var(--primary-light)' }}>Connect</Box> with Your Team Seamlessly
                                </Typography>

                                <Typography variant="h5" color="text.secondary" sx={{ mb: 3 }}>
                                    Professional video conferencing made simple
                                </Typography>

                                <Button component={Link} to="/auth" variant="contained" size="large" startIcon={<ArrowForwardIosIcon />} sx={{ backgroundColor: 'var(--primary-main)', '&:hover': { backgroundColor: 'var(--primary-dark)' }, borderRadius: 2, py: 1.5 }}>
                                    Get Started
                                </Button>
                            </Box>
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                                <img src="/mobile.png" alt="" />
                            </Box>
                        </Grid>
                    </Grid>
                </div>
            </Container>

        </div>
    )
}
