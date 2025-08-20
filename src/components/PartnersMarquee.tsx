// app/components/PartnersMarquee.tsx
'use client';

import * as React from 'react';
import { Box, Stack, Typography, keyframes } from '@mui/material';
import Image from 'next/image';
import { appColor } from '@/constant/colors';

const LOGOS = [
  { id: 1, src: '/images/partner.png', alt: 'CPD Certified' },
  { id: 2, src: '/images/partner.png', alt: 'CPD Certified' },
  { id: 3, src: '/images/partner.png', alt: 'CPD Certified' },
  { id: 4, src: '/images/partner.png', alt: 'CPD Certified' },
  { id: 5, src: '/images/partner.png', alt: 'CPD Certified' },
];

const scroll = keyframes`
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); } /* shift by half because we duplicate content */
`;

export default function PartnersMarquee() {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);      // start when seen
          io.disconnect();      // keep running forever
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // duplicate for a seamless loop
  const track = [...LOGOS, ...LOGOS];

  return (
    <Box ref={ref} sx={{ py: 1.5, overflow: 'hidden' }}>
      <Typography sx={{ fontWeight: 700, fontSize: 14,px:2, color: appColor.primary, mb: 1.5 }}>
        Our Partners
      </Typography>

      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          // subtle fade on edges
          maskImage:
            'linear-gradient(to right, transparent 0, black 8%, black 92%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0, black 8%, black 92%, transparent 100%)',
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          spacing={6} // gap between logos
          sx={{
            width: '200%',               // because we duplicated the logos
            animation: inView ? `${scroll} 18s linear infinite` : 'none',
            // reduce motion accessibility
            '@media (prefers-reduced-motion: reduce)': {
              animation: 'none',
            },
            // pause on hover (optional)
            '&:hover': { animationPlayState: 'paused' },
          }}
        >
          {track.map((logo, idx) => (
            <Box key={`${logo.id}-${idx}`} sx={{ flex: '0 0 auto' }}>
              <Image
                src={logo.src}
                alt={logo.alt}
                width={110}
                height={110}
                style={{ width: 110, height: 'auto', display: 'block', opacity: 0.95 }}
                priority={idx < 5} // only first set eager
              />
            </Box>
          ))}
        </Stack>
      </Box>
    </Box>
  );
}
