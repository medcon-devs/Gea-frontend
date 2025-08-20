'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Stack,
  Typography,
  alpha,
  keyframes,
  useTheme,
} from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { appColor } from '@/constant/colors';

const slideIn = keyframes`
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
`;
const cardIn = keyframes`
  from { opacity: 0; transform: translateY(14px) scale(.98); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
`;
const slowWobble = keyframes`
  0%   { transform: rotate(0deg) translateX(0); }
  20%  { transform: rotate(-1.3deg) translateX(-4px); }
  40%  { transform: rotate( 1.3deg) translateX( 4px); }
  60%  { transform: rotate(-0.6deg) translateX(-3px); }
  80%  { transform: rotate( 0.6deg) translateX( 3px); }
  100% { transform: rotate(0deg) translateX(0); }
`;
type RadarItem = {
  id: string | number;
  title: string;
  thumbnail: string;
  href?: string;
};

type Props = {
  items: RadarItem[];
  title?: string;
  subtitle?: string;
  viewAllHref?: string;
};

export default function GEARadarSection({
  items,
  title = 'GEA Radar',
  subtitle = "Editor's Choice",
  viewAllHref,
}: Props) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = React.useState(false);
  const theme = useTheme();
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
        p: isMd1150 ? 4 : { xs: 2, sm: 3 },
        m: 2,
        bgcolor: bg,
        borderRadius: 4,
        overflow: 'hidden',
        display: 'grid',
        gridTemplateColumns: isMd1150 ? '22vw 1fr' : '1fr',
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
      <Box>
        <Stack spacing={1} sx={{ minWidth: 0 }}>
          <Typography sx={{ fontWeight: 800, fontSize: 32, color: appColor.primary, lineHeight: 1.1 }}>
            {title}
          </Typography>
          <Typography color={appColor.primary} sx={{ maxWidth: 340, fontSize: 14 }}>
            {subtitle}
          </Typography>
        </Stack>

        {viewAllHref && (
          <Button
            component={Link}
            href={viewAllHref}
            size="medium"
            variant="contained"
            sx={{
              borderRadius: 999,
              mt: 2,
              px: 2.5,
              bgcolor: appColor.secondery,
              textTransform: 'none',
              fontSize: 15,
            }}
          >
            View All
          </Button>
        )}

        <Box
         sx={{
            maxWidth:"300px",
            marginX:"auto",
            animation: `${slowWobble} 2.8s ease-in-out infinite`,
            transformOrigin: '50% 90%',
            willChange: 'transform',
            '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
          }}
        >
          <Image
            src="/images/home/new/gearadar.png"
            alt="GEA Radar Illustration"
            width={300}
            height={200}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </Box>
      </Box>

      {/* RIGHT SIDE */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
          gap: isMd1150 ? 2 : 1.5,
        }}
      >
        {(items ?? []).slice(0, 2).map((it, idx) => (
          <RadarCard key={it.id} item={it} inView={inView} delayMs={120 * idx} />
        ))}
      </Box>
    </Box>
  );
}

function RadarCard({
  item,
  inView,
  delayMs = 0,
}: {
  item: RadarItem;
  inView: boolean;
  delayMs?: number;
}) {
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
      // 👇 ensure equal height with siblings and enable column layout
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
    }}
  >
    <CardActionArea
      href={item.href}
      component={item.href ? 'a' : 'div'}
      sx={{
        // 👇 make the action area fill the card and behave as a column
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <Image
          src={item.thumbnail}
          alt={item.title}
          width={500}
          height={280}
          style={{ width: '100%', height: 'auto', display: 'block' }}
        />
      </Box>
  
      <CardContent
        sx={{
          // 👇 let this area grow and hold the button at the end
          display: 'flex',
          flexDirection: 'column',
          flexGrow: 1,
        }}
      >
        <Typography sx={{ fontSize: 15, color: appColor.primary, fontWeight: 700 }}>
          {item.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ my: 0.5 }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.
        </Typography>
  
        <Button
          size="small"
          variant="outlined"
          sx={{
            // 👇 this pushes it to the bottom within CardContent
            mt: 'auto',
            borderRadius: 20,
            textTransform: 'none',
            px: 3,
            fontSize: 13,
            bgcolor: '#E0E6ED',
            border: 'none',
            color: '#263A81',
            width: 1,
          }}
        >
          Read Full Highlight
        </Button>
      </CardContent>
    </CardActionArea>
  </Card>
  

  );
}
