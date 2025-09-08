'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
// import { Theme } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';

import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { appColor } from '@/constant/colors';
import { Grid } from '@mui/material';
import MyDreawer from './Drawer';
const Header = () => {
  const [token, setToken] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);

  const pathname = usePathname();
  const path = usePathname() ?? ''; 
  const router = useRouter();
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  const navItems = useMemo(
    () => [
      { label: 'home', href: '/hcp/home/', icon: '/icons/home.svg' },
      { label: 'podcast', href: '/hcp/reels/', icon: '/icons/podcast.svg' },
      { label: 'notification', href: '/hcp/notification/', icon: '/icons/notification.svg' },
      { label: 'user', href: '/hcp/user/', icon: '/icons/user.svg' },
    ],
    []
  );

  useEffect(() => {
    const savedToken = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    setToken(savedToken);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setMenuAnchor(null);
    console.log("path", path)
  }, [path]);

  const handleNavClick = (href: string) => {
    if (token) {
      router.push(href);
    } else {
      router.push('/hcp/login/');
    }
  };
  const norm = (s: string) => s.replace(/\/+$/, '');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    router.push('/hcp/login');
  };

  return (
    <AppBar position="sticky" color="inherit" elevation={2} sx={{ pt: 0.1 }}>
      {/* <Grid container sx={{ backgroundColor: "Red", padding: "0px 30px" }} > */}


      {/* <Toolbar disableGutters sx={{ gap: 1 }}> */}
      {/* Logo */}


      {/* <Box sx={{ flexGrow: 1,backgroundColor:"green", height:10 }} /> */}

      {/* Desktop Nav */}
      {/* {isDesktop ? ( */}
      <Grid container sx={{ padding: { xs: "0px 10px", md: "0px 30px", sm: "0px 30px" } }} >
        <Grid
          width={240}
          display={{ md: "block", sm: "none", xs: "none" }}
        // size={{ md: 2, sm: 0 }} display={{ md: 'block', sm: "none", xs: "none" }} 
        >
          <Box component={Link} href="/hcp/home" sx={{ display: "flex", padding: "10px 20px", alignItems: 'center', backgroundColor: appColor.primary }}>
            <Box
              component="img"
              src="/images/logo-white.png"
              alt="HCP Logo"
              sx={{ height: 35, width: 'auto', marginX: "auto" }}
            />
          </Box>
        </Grid>

        <Grid display={{ md: "none" }}
          width={60}
        // size={{ md: 0, sm: 1, xs: 1 }}
        >
          <IconButton sx={{ mt: 1 }} onClick={() => setMobileOpen(v => !v)} edge="end" aria-label="menu">
            <MenuIcon />
          </IconButton>
          <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)} anchor="left"  PaperProps={{ sx: { width: "90%",maxWidth:300, bgcolor: '#fff', boxShadow: 'none' } }}>
            <MyDreawer onNavigate={(href) => { router.push(href); }} onClose={() => setMobileOpen(false)}     sx={{ height: 'auto', m: 0, }}/>
          </Drawer>
          {/* <Drawer
            anchor="åleft"
            open={mobileOpen}
            onClose={() => setMobileOpen(false)}
            PaperProps={{ sx: { pt: 2 } }}
            sx={{ width: "70%" }}

          >
           
          </Drawer> */}
        </Grid>
        <Grid display={"flex"}
          flex={1}
          //  size={{ md: 10, sm: 11, xs: 11 }} 
          sx={{ alignContent: 'end' }}>
          <Box sx={{ display: 'flex', width: { md: "70%", sm: "70%", xs: "100%" }, alignItems: 'flex-end', alignContent: "center", justifyContent: "space-around", }}>
            {navItems.map(item => {
              // const active = pathname.replace(/[^a-zA-Z]$/, '') === item.href;
              // const active = path.includes(item.href);
              const active = norm(path).startsWith(norm(item.href));
              return (
                <Box
                key={item.href} 
                sx={{ textAlign: "center", display: "flex", flexDirection: "column", alignContent: "space-between" }}>
                  <IconButton
                    key={item.href}
                    onClick={() => handleNavClick(item.href)}
                    aria-label={item.label}
                    size="small"

                    sx={{
                      borderRadius: 2,
                      // bgcolor: active ? 'primary.light' : 'transparent',
                      '&:hover': { bgcolor: active ? 'action.hover' : 'action.hover' }
                    }}
                  >
                    <Box
                      component="img"
                      src={item.icon}
                      alt={item.label}
                      mb={1}
                      sx={{
                        width: { md: 25, sm: 25, xs: 20 },
                        height: { md: 25, sm: 25, xs: 20 },
                        filter: active ? appColor.primeryFilter : appColor.grayFilter,
                        '&:hover': {
                          filter:
                            appColor.primeryFilter,
                        },
                      }}
                    />

                  </IconButton>
                  {active ? <Box bottom={0} height={5} maxWidth={"100px"} width={"12vw"} sx={{ backgroundColor: appColor.secondery, borderTopRightRadius: "8px", borderTopLeftRadius: "8px" }}></Box> : <Box maxWidth={"100px"} width={"10vw"}> </Box>}
                </Box>
              );
            })}


          </Box>
          <Box flex={1} display={{ sm: "block", xs: "none", md: "block" }} alignItems={"center"} alignContent={"center"} textAlign={"end"}>


            {token ? (
              <>
                <Button onClick={handleLogout} style={{ backgroundColor: appColor.secondery, borderRadius: "20px", color: "#fff", padding: "10px 20px" }}>
                  Log out
                </Button>
                {/* <IconButton
                      onClick={e => setMenuAnchor(e.currentTarget)}
                      aria-label="account menu"
                      size="small"
                    >
                      <AccountCircleIcon />
                    </IconButton>
                    <Menu
                      anchorEl={menuAnchor}
                      open={Boolean(menuAnchor)}
                      onClose={() => setMenuAnchor(null)}
                      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                      transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                    >
                      <MenuItem component={Link} href="/hcp/account" onClick={() => setMenuAnchor(null)}>
                        My Profile
                      </MenuItem>
                      <MenuItem
                        onClick={() => {
                          setMenuAnchor(null);
                          handleLogout();
                        }}
                      >
                        Sign Out
                      </MenuItem>
                    </Menu> */}
              </>
            ) : (
              <>
                <Button
                  component={Link}
                  href="/hcp/signup"
                  variant="contained"
                  sx={{ bgcolor: appColor.secondery, borderRadius: 999, mr: 1 }}
                >
                  Register
                </Button>
                <Button
                  component={Link}
                  href="/hcp/login"
                  variant="outlined"
                  sx={{ borderRadius: 999, bgcolor: "#E0E6ED", borderColor: "transparent", color: appColor.primary }}
                >
                  Login
                </Button>
              </>
            )}
          </Box>
        </Grid>
      </Grid>

      {/* ) : (
        // Mobile Hamburger
        <IconButton onClick={() => setMobileOpen(v => !v)} edge="end" aria-label="menu">
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </IconButton>
      )} */}
      {/* </Toolbar> */}
      {/* </Grid> */}

      {/* Mobile Drawer */}

    </AppBar>
  );
};

export default Header;
