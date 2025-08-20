// app/components/HeroIntro.tsx
'use client';

import * as React from 'react';
import Image from 'next/image';
import { Box, Stack, Typography } from '@mui/material';
import { keyframes } from '@mui/material/styles';
import { appColor } from '@/constant/colors';

const slideUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const popIn = keyframes`
  0%   { opacity: 0; transform: scale(.94) translateY(8px); filter: blur(2px); }
  60%  { opacity: 1; transform: scale(1.02) translateY(0); filter: blur(0); }
  100% { opacity: 1; transform: scale(1); }
`;

export default function HeroIntro() {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Box
      ref={ref}
      sx={{
        px: { xs: 2, sm: 2, md: 2 },
        py: { xs: 4, sm: 4, md: 4 },
        bgcolor: '#fff',
        borderRadius: 3,
        overflow: 'hidden',
      }}
    >
      <Stack
        direction={{xs: 'column-reverse', sm: 'row', md: 'row' }}
        alignItems={{ xs: 'flex-start', md: 'center' }}
        justifyContent="space-between"
        spacing={{ xs: 3, md: 4 }}
      >
        {/* Left: text */}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography
            // variant="h4"
            sx={{
              fontWeight: 800,
              lineHeight: 1.15,
              fontSize:40,
              color: appColor.primary,
              animation: inView ? `${slideUp} .65s ease-out both` : 'none',
              '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
            }}
          >
            Bridging Medical Education and Excellence in Patient Care
          </Typography>
            <Box height={5} maxWidth={300}  my={3} sx={{bgcolor:appColor.secondery,}}></Box>
          <Typography
            
            sx={{
              mt: 1.5,
              fontSize:17,
              maxWidth: 780,
              color: 'text.secondary',
              animation: inView ? `${slideUp} .6s ease-out .12s both` : 'none',
              '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
            }}
          >
            We believe that continuous learning drives better patient outcomes. GEA is a
            comprehensive medical education hub that connects healthcare professionals
            to expert knowledge and interactive learning experiences.
          </Typography>
        </Box>

        {/* Right: two images (SWITCHED). Shape LEFT, Intro photo RIGHT (square). */}
        <Box
          sx={{
            width: { xs: 260, sm: 220, md: 350 },
            height: { xs: 170, sm: 140, md: 220 },
            flexShrink: 0,
            display: 'flex',
            gap: { xs: 1.5, md: 2 },
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* LEFT: shape */}
          <Box
            sx={{
              position: 'relative',
              height: '100%',
              flex: 1,            // take remaining space
              minWidth: 0,
              borderRadius: 3,
              overflow: 'hidden',
              opacity: 0,
              animation: inView ? `${popIn} .7s ease-out .10s both` : 'none',
              '@media (prefers-reduced-motion: reduce)': { animation: 'none', opacity: 1 },
            }}
          >
            <Image
              src="/images/home/new/introshap.png"
              alt="decorative shape"
              fill
              style={{ objectFit: 'contain', background: 'transparent' }}
              sizes="(max-width: 900px) 50vw, 260px"
              priority={false}
            />
          </Box>

          {/* RIGHT: intro photo — PERFECT SQUARE (width == height) */}
          <Box
            sx={{
              position: 'relative',
              height: '100%',
              aspectRatio: '1 / 1', // width equals height
              flex: '0 0 auto',      // do not stretch
              borderRadius: '50%',
              overflow: 'hidden',
              boxShadow: 3,
              opacity: 0,
              animation: inView ? `${popIn} .7s ease-out .22s both` : 'none',
              '@media (prefers-reduced-motion: reduce)': { animation: 'none', opacity: 1 },
            }}
          >
            <Image
              src="/images/home/new/intro.png"
              alt="intro photo"
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 900px) 50vw, 260px"
              priority={false}
            />
          </Box>
        </Box>
      </Stack>
    </Box>
  );
}
