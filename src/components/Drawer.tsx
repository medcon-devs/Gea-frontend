'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import Badge from '@mui/material/Badge';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';

// Icons
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import { appColor } from '@/constant/colors';

type MyDreawerProps = {
    onNavigate?: (href: string) => void;
    onClose?: () => void;
    sx?: object;
};

export default function MyDreawer({ onNavigate, onClose, sx }: MyDreawerProps) {
    const handleNav = (href: string) => {
        onNavigate?.(href);
        onClose?.();
    };

    const navItems = [
        { label: 'Mythbusters', icon: '/icons/drawer/my_thbusters.svg', href: '/hcp/mythbusters' },
        { label: 'SkillStation', icon: '/icons/drawer/skill_station.svg', href: '/hcp/skillstation' },
        { label: 'GEA Radar', icon: '/icons/drawer/gea_radar.svg', href: '/hcp/radar' },
        { label: 'GEA Live', icon: '/icons/drawer/gea_live.svg', href: '/live' },
        { label: 'Insight Bites', icon: '/icons/drawer/insight_bites.svg', href: '/insight-bites' },
        { label: 'About us', icon: '/icons/drawer/about_us.svg', href: '/about' },
    ];

    return (
        <Box
            sx={{
                width: "100%",
                bgcolor: '#fff',
                borderRadius: 3,
                m: 1,                // inset look like your screenshot
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                ...sx,
            }}
        >
            {/* Body padding wrapper */}
            <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', height: '100%', gap: 2 }}>
                {/* Search */}

                <Box
                    component="img"
                    src="/images/logo.png"
                    alt="HCP Logo"
                    sx={{ height: 45, width: 'auto', marginX: "auto", display: { md: "none" } }}
                />

                <Box display={{md:"none"}} position={"absolute"} right={10} top={10}>

                    <IconButton onClick={onClose}>
                        <CloseIcon />
                    </IconButton>
                </Box>
                <TextField
                    size="small"
                    placeholder="Search by keywords..."
                    fullWidth
                    InputProps={{
                        sx: { borderRadius: 1, bgcolor: '#fff', padding: 1 },
                        endAdornment: (
                            <InputAdornment position="end">
                                <IconButton
                                    size="small"
                                    sx={{
                                        bgcolor: appColor.primary,
                                        color: '#fff',
                                        '&:hover': { bgcolor: '#0c2f51' },
                                        width: 34,
                                        height: 34,
                                        borderRadius: 1,
                                    }}
                                >
                                    <SearchIcon fontSize="small" />
                                </IconButton>
                            </InputAdornment>
                        ),
                    }}
                />
                <Box
                    sx={{
                        p: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2,
                        flex: 1,            // <-- take remaining space
                        minHeight: 0,       // <-- flexbox scroll fix
                        overflowY: 'auto',  // <-- own the scroll here
                    }}
                >
                    {/* Main nav */}
                    <List sx={{ pt: 0 }}>
                        {navItems.map((item) => (
                            <ListItem key={item.label} disablePadding>
                                <ListItemButton
                                    onClick={() => handleNav(item.href)}
                                    sx={{
                                        borderRadius: 2,
                                        px: 1,
                                        '& .MuiListItemIcon-root': { minWidth: 40 },
                                    }}
                                >
                                    <Box
                                        component="img"
                                        src={item.icon}
                                        alt={item.label}
                                        sx={{ width: 25, height: 25, mr: 1.5 }}
                                    />
                                    {/* <ListItemIcon sx={{ color: '#577898' }}>{item.icon}</ListItemIcon> */}
                                    <ListItemText
                                        primary={item.label}
                                        primaryTypographyProps={{ fontSize: 16, color: '#0F3A63' }}
                                    />
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>

                    <Divider />

                    {/* Shortcuts */}
                    <Box>
                        <Typography variant="h5" sx={{ fontWeight: 700, color: '#0F3A63', mb: 0.5 }}>
                            Shortcuts
                        </Typography>

                        <List sx={{ pt: 0 }}>
                            <ListItem disablePadding>
                                <ListItemButton
                                    onClick={() => handleNav('/courses')}
                                    sx={{ borderRadius: 2, px: 1, '& .MuiListItemIcon-root': { minWidth: 40 } }}
                                >
                                    <ListItemIcon sx={{ color: '#577898' }}>

                                        <Box
                                            component="img"
                                            src={"/icons/drawer/my_courses.svg"}
                                            alt={"my_courses"}
                                            sx={{ width: 25, height: 25, mr: 1.5 }}
                                        />

                                    </ListItemIcon>
                                    <ListItemText
                                        primary="My Courses"
                                        primaryTypographyProps={{ fontSize: 16, color: '#0F3A63' }}
                                    />
                                    <Badge color="error" badgeContent={2}></Badge>
                                </ListItemButton>
                            </ListItem>

                            <ListItem disablePadding>
                                <ListItemButton
                                    onClick={() => handleNav('/contact')}
                                    sx={{ borderRadius: 2, px: 1, '& .MuiListItemIcon-root': { minWidth: 40 } }}
                                >
                                    <ListItemIcon sx={{ color: '#577898' }}>
                                        <Box
                                            component="img"
                                            src={"/icons/drawer/contact_us.svg"}
                                            alt={"my_courses"}
                                            sx={{ width: 25, height: 25, mr: 1.5 }}
                                        />
                                    </ListItemIcon>
                                    <ListItemText
                                        primary="Contact us"
                                        primaryTypographyProps={{ fontSize: 16, color: '#0F3A63' }}
                                    />
                                </ListItemButton>
                            </ListItem>
                        </List>
                    </Box>

                    <Divider sx={{ my: 1.5 }} />

                    {/* Upcoming Events */}
                    <Box>
                        <Typography variant="h5" sx={{ fontWeight: 700, color: '#0F3A63', mb: 1 }}>
                            Upcoming Events
                        </Typography>

                        <Card variant="outlined" sx={{ borderColor: '#2B78A0', borderRadius: 2, bgcolor: '#F0F4F8' }}>
                            <CardContent sx={{ '&:last-child': { pb: 2 } }}>
                                <Typography variant="caption" sx={{ display: 'block', color: '#2B78A0', fontWeight: 600, mb: 0.5 }}>
                                    August 15, 2025
                                </Typography>

                                <Typography variant="subtitle2" sx={{ color: '#0F3A63', fontWeight: 700, lineHeight: 1.2, mb: 1 }}>
                                    Global and country-level
                                    <br />
                                    frequencies of
                                </Typography>

                                <Button
                                    size="small"
                                    variant="contained"
                                    sx={{
                                        bgcolor: '#2B9FBF',
                                        textTransform: 'none',
                                        borderRadius: 999,
                                        px: 2,
                                        py: 0.5,
                                        '&:hover': { bgcolor: '#278ea9' },
                                    }}
                                    onClick={() => handleNav('/events/1')}
                                >
                                    Register now
                                </Button>
                            </CardContent>
                        </Card>
                    </Box>

                    {/* Push footer to bottom */}
                    <Box sx={{ flexGrow: 1 }} />

                    {/* Footer */}
                    <Typography variant="caption" align="center" sx={{ color: '#8AA1B4', pb: 1 }}>
                        2025: Global Education Academy
                    </Typography>
                </Box>
            </Box>
        </Box>
    );
}
