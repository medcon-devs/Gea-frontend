'use client';

import Link from 'next/link';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import MuiLink from '@mui/material/Link';
import IconButton from '@mui/material/IconButton';
import SvgIcon, { SvgIconProps } from '@mui/material/SvgIcon';

// MUI icons
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

// Your search component (kept as-is)
import NavbarSearch from './NavbarSearch';
import { appColor } from '@/constant/colors';
import { Grid } from '@mui/material';

// Minimal TikTok icon using SvgIcon
function TikTokIcon(props: SvgIconProps) {
  // Simple TikTok glyph; adjust viewBox/path if you prefer another style
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <path d="M21 8.5a6.8 6.8 0 0 1-4.3-1.6v6.37a6.27 6.27 0 1 1-5.9-6.26c.33 0 .65.03.96.08v2.75a3.56 3.56 0 1 0 2.53 3.4V2h2.2c.28 1.05.9 1.99 1.77 2.66A4.6 4.6 0 0 0 21 5.35v3.15Z" />
    </SvgIcon>
  );
}

export default function TopBar() {
  return (
    <AppBar
      position="sticky"
      elevation={2}
      sx={{
        bgcolor: appColor.primary,
        color: '#fff',
        top: 0,
        zIndex: theme => theme.zIndex.appBar,
      }}
    >
      <Grid container display={"flex"}  sx={{ padding:{xs:"0px 10px",md:"0px 30px",sm:"0px 30px" } }}>
        {/* <Toolbar
          disableGutters
          sx={{
            py: 0.5,
            gap: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
          }}
        > */}
          {/* Left: Contact Info */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
            <Typography variant="body2" component="span">+971 77777</Typography>
            <Typography variant="body2" component="span" sx={{ opacity: 0.7 }}>|</Typography>
            <MuiLink
              component="a"
              href="mailto:info@gea-cme.com"
              underline="hover"
              color="inherit"
              variant="body2"
              sx={{ '&:hover': { opacity: 0.9 } }}
            >
              info@gea-cme.com
            </MuiLink>
          </Box>

          {/* Right: Search + Socials */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              flexWrap: 'wrap',
              ml: 'auto',
            }}
          >
          
            
            {/* Social Icons */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <IconButton
                component="a"
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                size="small"
                color="inherit"
                aria-label="Facebook"
                sx={{ '&:hover': { color: 'primary.light' } }}
              >
                <FacebookIcon fontSize="small" />
              </IconButton>

              <IconButton
                component="a"
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                size="small"
                color="inherit"
                aria-label="Instagram"
                sx={{ '&:hover': { color: 'secondary.light' } }}
              >
                <InstagramIcon fontSize="small" />
              </IconButton>

              <IconButton
                component="a"
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                size="small"
                color="inherit"
                aria-label="TikTok"
                sx={{ '&:hover': { opacity: 0.85 } }}
              >
                <TikTokIcon fontSize="small" />
              </IconButton>

              <IconButton
                component="a"
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                size="small"
                color="inherit"
                aria-label="LinkedIn"
                sx={{ '&:hover': { color: 'primary.light' } }}
              >
                <LinkedInIcon fontSize="small" />
              </IconButton>
            </Box>
          </Box>
        {/* </Toolbar> */}
      </Grid>
    </AppBar>
  );
}
