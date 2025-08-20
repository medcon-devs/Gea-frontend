// app/components/ReelsRow.tsx
'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Box,
  Card,
  CardActionArea,
  IconButton,
  Typography,
  Stack,
  alpha,
} from '@mui/material';
import ArrowBackIosNewRoundedIcon from '@mui/icons-material/ArrowBackIosNewRounded';
import ArrowForwardIosRoundedIcon from '@mui/icons-material/ArrowForwardIosRounded';
import { appColor } from '@/constant/colors';

export type ReelItem = {
  id: string | number;
  title?: string;
  thumbnail: string; // 9:16 image URL
  href?: string;
};

type Props = {
  title?: string;
  items: ReelItem[];
  viewAllHref?: string;
};

export default function ReelsRow({ title = 'Reels', items, viewAllHref }: Props) {
  const scrollerRef = React.useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    // trigger staggered transitions after first client render
    const t = setTimeout(() => setMounted(true), 10);
    return () => clearTimeout(t);
  }, []);

  const scrollBy = (dir: 'left' | 'right') => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = Math.min(360, el.clientWidth * 0.8);
    el.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  return (
    <Box sx={{ px: { xs: 1, sm: 2 }, py: 2, backgroundColor: '#fff', borderRadius: 3, position: 'relative' }}>
      {/* Header */}
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, color: appColor.primary }}>
          {title}
        </Typography>

        <Stack direction="row" spacing={0.5} alignItems="center">
          {/* <IconButton
            aria-label="scroll right"
            onClick={() => scrollBy('right')}
            size="small"
            sx={{ display: { xs: 'none', sm: 'inline-flex' }, mr: viewAllHref ? 1 : 0 }}
          >
            <ArrowForwardIosRoundedIcon fontSize="small" />
          </IconButton> */}

          {viewAllHref && (
            <Typography
              component={Link}
              href={viewAllHref}
              variant="body2"
              sx={{
                textDecoration: 'none',
                fontWeight: 600,
                color: appColor.primary,
                '&:hover': { textDecoration: 'underline' },
              }}
            >
              View All
            </Typography>
          )}
        </Stack>
      </Stack>

      {/* Horizontal scroller */}
      <Box
        ref={scrollerRef}
        sx={{
          position: 'relative',
          display: 'grid',
          gridAutoFlow: 'column',
          gridAutoColumns: { xs: '20%', sm: '28%', md: '11%' },
          gap: 1.5,
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          pb: 1,
          '&::-webkit-scrollbar': { height: 8 },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: (t) => alpha(t.palette.text.primary, 0.2),
            borderRadius: 999,
          },
          // show row-level arrows on hover (desktop)
          '&:hover .row-arrows': { opacity: 1, visibility: 'visible' },
        }}
      >
        {items.map((item, i) => (
          <ReelCard key={item.id} item={item} index={i} mounted={mounted} />
        ))}

        {/* Row-level arrows (NOT on cards) */}
       
      </Box>
      <Box 
       display={{xs:"none",sm:"block",md:"block"}}
    //    sx={{backgroundColor:"red"}}
       width={1}
       height={{md:"14vw",sm:"40vw"}}
       maxHeight={{md:240,sm:450}}
       position={"absolute"}
       top={{md:50,sm:70}}
       right={1}
       >
<IconButton
            onClick={() => scrollBy('left')}
            className="row-arrows"
            sx={{
              pointerEvents: 'auto',
              position: 'absolute',
              left: 4,
              top: 'calc(50% - 18px)',
              bgcolor: '#fff',
              color: appColor.primary,
              boxShadow: 2,
              '&:hover': { bgcolor: '#fff' },
              display: { xs: 'flex', sm: 'flex' },
            }}
            size="small"
            aria-label="scroll left"
          >
            <ArrowBackIosNewRoundedIcon fontSize="small" />
          </IconButton>

          {/* Right */}
          <IconButton
            onClick={() => scrollBy('right')}
            className="row-arrows"
            sx={{
              pointerEvents: 'auto',
              position: 'absolute',
              right: 4,
              top: 'calc(50% - 18px)',
              bgcolor: '#fff',
              color: appColor.primary,
              boxShadow: 2,
              '&:hover': { bgcolor: '#fff' },
              display: { xs: 'flex', sm: 'flex' },
            }}
            size="small"
            aria-label="scroll right"
          >
            <ArrowForwardIosRoundedIcon fontSize="small" />
          </IconButton>

       </Box>
    </Box>
  );
}

function ReelCard({ item, index, mounted }: { item: ReelItem; index: number; mounted: boolean }) {
  const delay = `${index * 80}ms`; // stagger amount
  const content = (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        overflow: 'hidden',
        bgcolor: 'background.paper',
        position: 'relative',
        scrollSnapAlign: 'start',

        // Staggered reveal using transitions
        opacity: mounted ? 1 : 0,
        transform: mounted ? 'translateY(0) scale(1)' : 'translateY(14px) scale(0.98)',
        transition: 'opacity .5s ease, transform .5s ease',
        transitionDelay: mounted ? delay : '0ms',

        '&:hover': { transform: 'translateY(6px)' },
      }}
    >
      <CardActionArea sx={{ position: 'relative', aspectRatio: '9 / 16' }}>
        {/* Thumbnail */}
        <Box sx={{ position: 'absolute', inset: 0 }}>
          <Image
            src={item.thumbnail}
            alt={item.title || 'Reel'}
            fill
            sizes="(max-width: 600px) 42vw, (max-width: 900px) 28vw, 18vw"
            style={{ objectFit: 'cover' }}
            priority={false}
          />
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.4) 80%)',
            }}
          />
        </Box>

        {/* Title */}
        {item.title && (
          <Typography
            variant="body2"
            sx={{
              position: 'absolute',
              left: 8,
              right: 8,
              bottom: 8,
              color: '#fff',
              fontWeight: 700,
              lineHeight: 1.2,
              textShadow: '0 1px 2px rgba(0,0,0,.5)',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {item.title}
          </Typography>
        )}
      </CardActionArea>
    </Card>
  );

  return item.href ? (
    <Box component={Link} href={item.href} sx={{ textDecoration: 'none' }}>
      {content}
    </Box>
  ) : (
    content
  );
}
