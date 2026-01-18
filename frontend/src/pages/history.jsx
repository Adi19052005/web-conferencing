import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom';
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import HomeIcon from '@mui/icons-material/Home';
import HistoryIcon from '@mui/icons-material/History';
import Paper from '@mui/material/Paper';

import { IconButton, Container } from '@mui/material';
export default function History() {


    const { getHistoryOfUser } = useContext(AuthContext);

    const [meetings, setMeetings] = useState([])


    const routeTo = useNavigate();

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const history = await getHistoryOfUser();
                setMeetings(history);
            } catch {
                // IMPLEMENT SNACKBAR
            }
        }

        fetchHistory();
    }, [])

    let formatDate = (dateString) => {

        const date = new Date(dateString);
        const day = date.getDate().toString().padStart(2, "0");
        const month = (date.getMonth() + 1).toString().padStart(2, "0")
        const year = date.getFullYear();

        return `${day}/${month}/${year}`

    }

    return (
        <Container maxWidth="md" sx={{ paddingTop: 4, paddingBottom: 4 }}>

            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: 700, color: 'var(--text-primary)' }}>Meeting History</Typography>

                <IconButton onClick={() => { routeTo('/home') }} sx={{ backgroundColor: 'var(--background-paper)', boxShadow: 'var(--shadow-sm)', '&:hover': { backgroundColor: 'var(--primary-light)', color: 'white', transform: 'scale(1.05)' }, transition: 'all var(--transition-base)' }} size="large">
                    <HomeIcon />
                </IconButton>
            </Box>

            {
                (meetings.length !== 0) ? meetings.map((e, i) => {
                    return (
                        <Card key={i} variant="outlined" sx={{ marginBottom: 2, borderRadius: '12px', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border-color)', transition: 'all var(--transition-base)', '&:hover': { boxShadow: 'var(--shadow-lg)', transform: 'translateY(-4px)', borderColor: 'var(--primary-light)' } }}>
                            <CardContent sx={{ p: 3 }}>
                                <Typography variant="h6" sx={{ fontWeight: 600, color: 'var(--text-primary)', mb: 1 }}>Code: {e.meetingCode}</Typography>
                                <Typography variant="body2" sx={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Date: {formatDate(e.date)}</Typography>
                            </CardContent>
                        </Card>
                    )
                }) : (
                    <Paper sx={{ padding: 6, textAlign: 'center', backgroundColor: 'var(--background-main)', borderRadius: '16px' }}>
                        <HistoryIcon sx={{ fontSize: 40, color: 'var(--primary-main)', mb: 1 }} />
                        <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>No meetings found</Typography>
                        <Typography color="text.secondary">You don't have any saved meetings yet. Join a meeting or create one to see history here.</Typography>
                    </Paper>
                )
            }

        </Container>
    )
}
