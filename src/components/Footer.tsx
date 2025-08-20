'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  Box,
  Container,
  Grid,
  Stack,
  Typography,
  Divider,
  Button,
  TextField,
  IconButton,
} from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
// TikTok isn't in MUI icons; use react-icons for that one:
import { FaTiktok } from 'react-icons/fa';
import { appColor } from '@/constant/colors';

export default function Footer() {
  const router = useRouter();

  const handleRedirect = (path: string) => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    router.push(token ? path : '/hcp/login');
  };

  return (
    <Box component="footer" sx={{ bgcolor: '#002854', color: '#fff', py: 6, mt: 10 }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="flex-start">
          {/* Left: Logo + Contact */}
          <Grid size={{xs:12,md:"auto"}} >
            <Stack spacing={2} sx={{ minWidth: { md: 280 } }}>
              <Box sx={{ lineHeight: 0 }}>
                <Link href="/" aria-label="GEA Home">
                  <Image
                    src="/images/logo-white.png"
                    alt="GEA Logo"
                    width={180}
                    height={48}
                    priority
                    style={{ height: 'auto', width: 'auto' }}
                  />
                </Link>
              </Box>

              <Box>
                <Typography fontWeight={700}>Contact number:</Typography>
                <Typography>ipsum dolor sit amet, consetetur sadipscing</Typography>
              </Box>
              <Box>
                <Typography fontWeight={700}>Email address:</Typography>
                <Typography>ipsum dolor sit amet, consetetur sadipscing</Typography>
              </Box>
              <Box>
                <Typography fontWeight={700}>Address:</Typography>
                <Typography>ipsum dolor sit amet, consetetur sadipscing</Typography>
              </Box>
            </Stack>
          </Grid>

          {/* Divider (desktop only) */}
          {/* <Grid
          size={{xs:12,md:1}}
            
            // xs={12}
            
            sx={{ display: { xs: 'none', md: 'flex' }, justifyContent: 'center',backgroundColor:"red" }}
          >
            <Divider
              orientation="vertical"
              flexItem
              sx={{ borderColor: 'rgba(235, 14, 14, 0.2)' }}
            />
          </Grid> */}

          {/* Right: Links + Newsletter */}
          <Box height={{md:250,sm:0}} width={2} bgcolor={"#fff"}></Box>
          <Grid size={{xs:12,sm:7}}>
            <Grid container spacing={4}>
              {/* Quick Links */}
              <Grid size={{xs:12,sm:6}}>
                <Typography fontWeight={700} sx={{ mb: 1 }}>
                  QUICK LINKS:
                </Typography>

                <Stack spacing={0.5}>
                  <Button
                    onClick={() => handleRedirect('/hcp/podcast')}
                    color="inherit"
                    sx={{
                      justifyContent: 'flex-start',
                      textTransform: 'none',
                      px: 0,
                      '&:hover': { textDecoration: 'underline', backgroundColor: 'transparent' },
                    }}
                  >
                    Podcast
                  </Button>
                  <Button
                    onClick={() => handleRedirect('/hcp/courses')}
                    color="inherit"
                    sx={{ justifyContent: 'flex-start', textTransform: 'none', px: 0, '&:hover': { textDecoration: 'underline', backgroundColor: 'transparent' } }}
                  >
                    Courses
                  </Button>
                  <Button
                    onClick={() => handleRedirect('/hcp/news')}
                    color="inherit"
                    sx={{ justifyContent: 'flex-start', textTransform: 'none', px: 0, '&:hover': { textDecoration: 'underline', backgroundColor: 'transparent' } }}
                  >
                    News
                  </Button>
                  <Button
                    onClick={() => handleRedirect('/hcp/events')}
                    color="inherit"
                    sx={{ justifyContent: 'flex-start', textTransform: 'none', px: 0, '&:hover': { textDecoration: 'underline', backgroundColor: 'transparent' } }}
                  >
                    Events
                  </Button>
                  <Button
                    onClick={() => handleRedirect('/hcp/spotlights')}
                    color="inherit"
                    sx={{ justifyContent: 'flex-start', textTransform: 'none', px: 0, '&:hover': { textDecoration: 'underline', backgroundColor: 'transparent' } }}
                  >
                    Spotlight
                  </Button>
                </Stack>
              </Grid>

              {/* Newsletter */}
              <Grid size={{xs:12,sm:6}} >
                <Typography fontWeight={700} sx={{ mb: 1 }}>
                  Join our newsletter to stay updated!
                </Typography>
                <Stack spacing={1.5}>
                  <TextField
                    size="small"
                    fullWidth
                    placeholder="Full name"
                    InputProps={{ sx: { bgcolor: '#fff', color: '#000' } }}
                  />
                  <TextField
                    size="small"
                    type="email"
                    fullWidth
                    placeholder="Email address"
                    InputProps={{ sx: { bgcolor: '#fff', color: '#000' } }}
                  />
                  <Button
                    variant="contained"
                    sx={{
                      bgcolor: '#01778B',
                      '&:hover': { bgcolor: '#016a7b' },
                      textTransform: 'none',
                      fontWeight: 600,
                      width: { xs: '100%', sm: '50%' },
                    }}
                  >
                    Submit
                  </Button>
                </Stack>

                {/* Social Icons */}
                <Stack direction="row" spacing={1.5} sx={{ mt: 3 }}>
                  <IconButton
                    component="a"
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ color: '#fff', '&:hover': { color: '#90caf9' } }}
                    aria-label="Facebook"
                  >
                    <FacebookIcon />
                  </IconButton>
                  <IconButton
                    component="a"
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ color: '#fff', '&:hover': { color: '#f48fb1' } }}
                    aria-label="Instagram"
                  >
                    <InstagramIcon />
                  </IconButton>
                  <IconButton
                    component="a"
                    href="https://tiktok.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ color: '#fff', '&:hover': { color: '#e0e0e0' } }}
                    aria-label="TikTok"
                  >
                    <FaTiktok />
                  </IconButton>
                  <IconButton
                    component="a"
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ color: '#fff', '&:hover': { color: '#64b5f6' } }}
                    aria-label="LinkedIn"
                  >
                    <LinkedInIcon />
                  </IconButton>
                </Stack>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
