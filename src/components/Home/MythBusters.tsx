// app/components/MythBusters.tsx
'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Box,
  Button,
  Card,
  CardActionArea,
  Stack,
  Typography,
  alpha,
  keyframes,
  useTheme,
} from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded';
import { appColor } from '@/constant/colors';
import NextLink from 'next/link';

const floatY = keyframes`
  0%   { transform: translateY(0); }
  50%  { transform: translateY(-12px); }
  100% { transform: translateY(0); }
`;
const slowWobble = keyframes`
  0%   { transform: rotate(0deg) translateX(0); }
  20%  { transform: rotate(-2.3deg) translateX(-8px); }
  40%  { transform: rotate( 2.3deg) translateX( 8px); }
  60%  { transform: rotate(-1.6deg) translateX(-6px); }
  80%  { transform: rotate( 1.6deg) translateX( 6px); }
  100% { transform: rotate(0deg) translateX(0); }
`;

export type MythItem = {
  id: string | number;
  title: string;
  thumbnail?: string;
  videoSrc?: string;
  href?: string;
};

type Props = {
  items: MythItem[];
  title?: string;
  subtitle?: string;
  viewAllHref?: string;
  illustrationSrc?: string;
  leftContent?: React.ReactNode;
};

const slideIn = keyframes`
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
`;
const cardIn = keyframes`
  from { opacity: 0; transform: translateY(14px) scale(.98); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
`;

export default function MythBusters({
  items,
  title = 'MythBusters',
  subtitle = 'Debunking clinical myths',
 
  illustrationSrc = '/images/home/new/mice.png',
  leftContent,
}: Props) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = React.useState(false);
  const theme = useTheme();

  // 👉 Treat widths < 1150px as "small"
  const isMd1150 = useMediaQuery('(min-width:1150px)');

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

  const bg = alpha(theme.palette.primary.light, 0.15);

  return (
    <Box
      ref={ref}
      sx={{
        // padding behaves like sm until 1150, then like md
        p: isMd1150 ? 4 : { xs: 2, sm: 3 },
        m: 2,
        bgcolor: bg,
        borderRadius: 4,
        overflow: 'hidden',
        display: 'grid',
        // single column under 1150; two columns at/above 1150
        gridTemplateColumns: isMd1150 ? '20vw 1fr' : '1fr',
        // column gap only when >= 1150
        ...(typeof window === 'undefined'
          ? {}
          : {
              columnGap: isMd1150 ? theme.spacing(3) : 0,
            }),
        rowGap: 2,
        alignItems: 'center',
        animation: inView ? `${slideIn} .6s ease-out both` : 'none',
      }}
    >
      {/* LEFT SIDE */}
      {leftContent ? (
        <Box>{leftContent}</Box>
      ) : (
        <Box>
          <Stack spacing={1} sx={{ minWidth: 0 }}>
            <Typography sx={{ fontWeight: 800, fontSize: 35, color: appColor.primary, lineHeight: 1.1 }}>
              {title}
            </Typography>
            <Typography color={appColor.primary} sx={{ maxWidth: 340, fontSize: 14 }}>
              {subtitle}
            </Typography>
          </Stack>

          <Box display="flex" alignItems="center" gap={2}>
            
              <Button
                component={Link}
                href={`/hcp/mythbusters/`}
                size="medium"
                variant="contained"
                sx={{
                    position:"absolute",
                    zIndex:100,
                  alignSelf: 'start',
                  borderRadius: 999,
                  mt: 5,
                  px: 2.5,
                  bgcolor: appColor.secondery,
                  textTransform: 'none',
                  fontSize: 15,
                }}
              >
                View All
              </Button>
            

            {/* Mic image with float + wobble */}
            <Box
              sx={{
                position: 'relative',
                mt: 2,
                // image width follows sm under 1150; md size at/above 1150
                width: isMd1150 ? 240 : { xs: 220, sm: 260 },
                mx: 'auto',
              }}
            >
              <Box
                sx={{
                    
                  animation: `${floatY} 7s ease-in-out infinite`,
                  willChange: 'transform',
                  '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
                }}
              >
                <Box
                  sx={{
                    animation: `${slowWobble} 2.8s ease-in-out infinite`,
                    transformOrigin: '50% 90%',
                    willChange: 'transform',
                    '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
                  }}
                >
                  <Image
                    src={illustrationSrc}
                    alt="Podcast microphone"
                    width={280}
                    height={190}
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                  />
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      )}

      {/* RIGHT SIDE */}
      <Box
        sx={{
          display: 'grid',
          // keep your sm layout rules; md-specific tweaks only apply >=1150 via isMd1150 if needed
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
          gap: isMd1150 ? 2 : 1.5,
        }}
      >
        {(items ?? []).slice(0, 2).map((it, idx) => (
          <VideoOrImageCard key={it.id} item={it} inView={inView} delayMs={120 * idx} />
        ))}
      </Box>
    </Box>
  );
}

function VideoOrImageCard({
  item,
  inView,
  delayMs = 0,
}: {
  item: MythItem;
  inView: boolean;
  delayMs?: number;
}) {
  const media = item.videoSrc ? (
    <Box sx={{ position: 'relative', aspectRatio: '5 / 5', pt: 2, px: 2, backgroundColor: 'white' }}>
      <Box
        component="video"
        src={item.videoSrc}
        muted
        playsInline
        loop
        autoPlay
        preload="metadata"
        sx={{ width: '100%', minWidth: '200px', height: '70%', objectFit: 'cover', display: 'block' }}
      />
      <Box sx={{ position: 'absolute', inset: 0 }} />
      <Box sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', height: '70%' }}>
        <Box
          sx={{
            width: 60,
            height: 60,
            borderRadius: '50%',
            bgcolor: appColor.secondery,
            display: 'grid',
            placeItems: 'center',
            boxShadow: 2,
          }}
        >
          <PlayArrowRounded sx={{ color: '#fff', fontSize: 40 }} />
        </Box>
      </Box>
      <Typography sx={{ fontSize: 17, mt: 1, fontWeight: 700 }}>{item.title}</Typography>
    </Box>
  ) : (
    <Box sx={{ position: 'relative', aspectRatio: '16 / 9' }}>
      <Image src={item.thumbnail!} alt={item.title} fill sizes="(max-width: 900px) 50vw, 420px" style={{ objectFit: 'cover' }} />
    </Box>
  );

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        overflow: 'hidden',
        bgcolor: '#fff',
        border: (t) => `1px solid ${alpha(t.palette.common.black, 0.06)}`,
        animation: inView ? `${cardIn} .55s ease-out both` : 'none',
        animationDelay: `${delayMs}ms`,
        '&:hover': { transform: 'translateY(-2px)' },
        transition: 'transform .2s ease',
      }}
    >
      <NextLink href={`/hcp/mythbusters/details/?id=${item.id}/`} style={{ display: 'block' }}>
      <CardActionArea  
      component={'div'}
      // component={item.href ? 'a' : 'div'}
      >
        {media}
      </CardActionArea>
      </NextLink>
    </Card>
  );
}
