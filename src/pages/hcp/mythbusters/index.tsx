'use client';

import {useRef, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Layout from '@/components/Layout';
import { appColor } from '@/constant/colors';
import { easeOut, motion, Variants } from 'framer-motion';
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
// --- MUI ---
import {
  Box,
  Container,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Chip,
  Button,
  Tabs,
  Tab,
  Breadcrumbs,
  Divider,
  Stack,
  Pagination,
  useMediaQuery,
  PaginationItem,
} from '@mui/material';
import Grid from '@mui/material/Grid'; // MUI v6 Grid with `size` prop
import SearchIcon from '@mui/icons-material/Search';
import TuneIcon from '@mui/icons-material/Tune';

// ----------------- Animations -----------------
const fadeInUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

// const gridStagger = {
//   hidden: { opacity: 1 },
//   visible: {
//     opacity: 1,
//     transition: { staggerChildren: 0.08, delayChildren: 0.12 },
//   },
// };

// const cardItem = {
//   hidden: { opacity: 0, y: 14, scale: 0.98 },
//   visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.32, ease: 'easeOut' } },
// };

const gridStagger: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.12 },
  },
};

const cardItem: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.35, ease: easeOut }, // <-- function, not string
  },
};
// ----------------- Types -----------------
export type thbuster = {
  id: number;
  thumb: string;
  duration: string; // also used as badge
  title: string;
  category: 'ALL' | 'CVD' | 'Diabetes' | 'Obesity';
  video: string;
  badge?: string;
};

// ----------------- Page -----------------
export default function HomePage() {
  const [token, setToken] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'ALL' | 'CVD' | 'Diabetes' | 'Obesity'>('ALL');
  const [page, setPage] = useState(1);
  const router = useRouter();

  const latestcardData: thbuster[] = [
    { id: 1, thumb: '/images/home/latestcard/card-thumbnail-1.jpg', duration: 'CPD Accredited', badge: 'CPD Accredited', title: 'Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD', category: 'CVD', video: 'https://res.cloudinary.com/medcon-dam/video/upload/v1738646434/Mobile_Banner_Slide_xuay6u.mp4' },
    { id: 2, thumb: '/images/home/latestcard/card-thumbnail-2.jpg', duration: 'CPD Accredited', badge: 'CPD Accredited', title: 'Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD', category: 'Diabetes', video: 'https://res.cloudinary.com/medcon-dam/video/upload/v1738646434/Mobile_Banner_Slide_xuay6u.mp4' },
    { id: 3, thumb: '/images/home/latestcard/card-thumbnail-3.jpg', duration: 'CPD Accredited', badge: 'CPD Accredited', title: 'Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD', category: 'Obesity', video: 'https://res.cloudinary.com/medcon-dam/video/upload/v1738646434/Mobile_Banner_Slide_xuay6u.mp4' },
    { id: 4, thumb: '/images/home/latestcard/card-thumbnail-1.jpg', duration: 'CPD Accredited', badge: 'CPD Accredited', title: 'Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD', category: 'CVD', video: 'https://res.cloudinary.com/medcon-dam/video/upload/v1738646434/Mobile_Banner_Slide_xuay6u.mp4' },
    { id: 5, thumb: '/images/home/latestcard/card-thumbnail-1.jpg', duration: 'CPD Accredited', badge: 'CPD Accredited', title: 'Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD', category: 'CVD', video: 'https://res.cloudinary.com/medcon-dam/video/upload/v1738646434/Mobile_Banner_Slide_xuay6u.mp4' },
    { id: 6, thumb: '/images/home/latestcard/card-thumbnail-2.jpg', duration: 'CPD Accredited', badge: 'CPD Accredited', title: 'Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD', category: 'Diabetes', video: 'https://res.cloudinary.com/medcon-dam/video/upload/v1738646434/Mobile_Banner_Slide_xuay6u.mp4' },
    { id: 7, thumb: '/images/home/latestcard/card-thumbnail-3.jpg', duration: 'CPD Accredited', badge: 'CPD Accredited', title: 'Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD', category: 'Obesity', video: 'https://res.cloudinary.com/medcon-dam/video/upload/v1738646434/Mobile_Banner_Slide_xuay6u.mp4' },
    { id: 8, thumb: '/images/home/latestcard/card-thumbnail-1.jpg', duration: 'CPD Accredited', badge: 'CPD Accredited', title: 'Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD', category: 'CVD', video: 'https://res.cloudinary.com/medcon-dam/video/upload/v1738646434/Mobile_Banner_Slide_xuay6u.mp4' },
    { id: 9, thumb: '/images/home/latestcard/card-thumbnail-1.jpg', duration: 'CPD Accredited', badge: 'CPD Accredited', title: 'Play football', category: 'Diabetes', video: 'https://res.cloudinary.com/medcon-dam/video/upload/v1738646434/Mobile_Banner_Slide_xuay6u.mp4' },
    { id: 10, thumb: '/images/home/latestcard/card-thumbnail-2.jpg', duration: 'CPD Accredited', badge: 'CPD Accredited', title: 'Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD', category: 'Obesity', video: 'https://res.cloudinary.com/medcon-dam/video/upload/v1738646434/Mobile_Banner_Slide_xuay6u.mp4' },
  ];

  const ITEMS_PER_PAGE = 8; // 4x2

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    setToken(savedToken);
  }, []);

  const handleCardClick = (id: number) => {
    if (token) router.push(`/hcp/mythbusters/details/?id=${id}`);
    else router.push('/hcp/login');
  };

  const isWide = useMediaQuery('(min-width:1150px)'); // treat <1150 as small

  const filtered = useMemo(() => {
    const byCategory = category === 'ALL' ? latestcardData : latestcardData.filter((c) => c.category === category);
    if (!query.trim()) return byCategory;
    return byCategory.filter((c) => c.title.toLowerCase().includes(query.toLowerCase()));
  }, [category, query]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  return (
    <Layout>
      {/* Top / Hero */}
      <Box sx={{ p: { md: 4, xs: 2 }, borderRadius: 3 }}>
        <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 2 }}>
          <Link href="/" style={{ textDecoration: 'none' }}>Home</Link>
          <Typography color="text.primary">mythbusters</Typography>
        </Breadcrumbs>

        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Box sx={{ bgcolor:appColor.secondery, borderRadius: 3 }}>
            <Container maxWidth="lg" sx={{ py: 4 }}>
              <Grid container spacing={isWide ? 6 : 3} alignItems="flex-end">
                {/* Left */}
                <Grid size={{ xs: 12, md: 7 }}>
                  <Typography variant={isWide ? 'h2' : 'h4'} fontWeight={700} color="#fff" gutterBottom>
                  Expert Talks <br /> On-the-Go
                  </Typography>

                  {/* Search pill */}
                  <TextField
                    fullWidth
                    placeholder="Search by keywords..."
                    value={query}
                    onChange={(e) => { setQuery(e.target.value); setPage(1); }}
                    sx={{
                      mt: 4,
                      maxWidth: 480,
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 999,
                        bgcolor: '#fff',
                        px: 2,
                        pr: 2,
                        boxShadow: 'inset 0 1px 2px rgba(16,24,40,0.06)',
                        '& fieldset': { borderColor: 'transparent' },
                        '&:hover fieldset': { borderColor: 'transparent' },
                        '&.Mui-focused fieldset': { borderColor: 'transparent' },
                        '& .MuiOutlinedInput-input': { pr: '96px' },
                      },
                      '& input::placeholder': { opacity: 1, color: '#98A2B3', fontStyle: 'italic' },
                    }}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end" sx={{ mr: 0.5 }}>
                          <IconButton
                            aria-label="filters"
                            edge="end"
                            onClick={() => { /* open filters */ }}
                            sx={{
                              mr: 1,
                              width: 36,
                              height: 36,
                              borderRadius: '50%',
                              bgcolor: appColor.secondery,
                              boxShadow: '0 1px 2px rgba(16,24,40,0.12)',
                              '&:hover': { bgcolor: '#0B6F6F' },
                              '& .MuiSvgIcon-root': { color: '#fff', fontSize: 20 },
                            }}
                          >
                            <TuneIcon />
                          </IconButton>
                          <IconButton
                            aria-label="search"
                            edge="end"
                            onClick={() => { /* trigger search */ }}
                            sx={{
                              width: 36,
                              height: 36,
                              borderRadius: '50%',
                              bgcolor: '#111827',
                              boxShadow: '0 1px 2px rgba(16,24,40,0.12)',
                              '&:hover': { bgcolor: '#0B1220' },
                              '& .MuiSvgIcon-root': { color: '#fff', fontSize: 20 },
                            }}
                          >
                            <SearchIcon />
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>

                {/* Right image */}
                <Grid size={{ xs: 12, md: 5 }}>
                  <Box sx={{ display: 'flex', justifyContent: { xs: 'center', md: 'flex-end' } }}>
                    <Box component="img" src="/images/podcast/intro-img.png" alt="Hero" sx={{ maxWidth: 360, width: '100%' }} />
                  </Box>
                </Grid>
              </Grid>
            </Container>
          </Box>
        </motion.div>
      </Box>

      {/* Header row */}
      <Container maxWidth="lg" sx={{ py: 3 }}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid>
            <Typography sx={{ fontSize: 25, color: '#000' }} fontWeight={700}>Podcasts</Typography>
          </Grid>
          <Grid>
            <Tabs
              value={category}
              onChange={(_, v) => { setCategory(v); setPage(1); }}
              variant="scrollable"
              scrollButtons="auto"
              // allowScrollButtonsMobile
              sx={{
                minHeight: 40,
                '& .MuiTab-root': {
                  minHeight: 40,
                  textTransform: 'none',
                  fontSize: '18px',
                  borderRadius: 2,
                  mx: 0.5,
                  px: 2,
                  bgcolor: (theme) => (theme.palette.mode === 'dark' ? '#2B2F3A' : (appColor.greyBlue || '#E9EEF5')),
                  color: '#000',
                  '&:hover': { opacity: 0.9 },
                  '&.Mui-selected': { bgcolor: appColor.secondery, color: '#fff' },
                },
                '& .MuiTabs-indicator': { display: 'none' },
              }}
            >
              <Tab value="ALL" label="ALL" />
              <Tab value="CVD" label="CVD" />
              <Tab value="Diabetes" label="Diabetes" />
              <Tab value="Obesity" label="Obesity" />
            </Tabs>
          </Grid>
        </Grid>
        <Divider sx={{ my: 2, backgroundColor: appColor.primary, height: 0.5 }} />
      </Container>

      {/* Cards */}
      <Container maxWidth="lg" sx={{ pb: 6 }}>
        <motion.div variants={gridStagger} initial="hidden" animate="visible">
          <Grid container spacing={3}>
            {paginated.map((course) => (
              <Grid key={course.id} size={{ xs: 12, sm: 6, md: isWide ? 3 : 4 }}>
                <motion.div variants={cardItem}>
                  <CourseCard
                    course={{ ...course, badge: course.badge ?? course.duration }}
                    onPrimary={() => handleCardClick(course.id)}
                    onSecondary={() => handleCardClick(course.id)}
                    onCard={() => handleCardClick(course.id)}
                  />
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>

        {/* Pagination */}
        <Stack alignItems="center" sx={{ mt: 5 }}>
          <Pagination
            count={pageCount}
            page={page}
            onChange={(_, v) => setPage(v)}
            shape="rounded"
            renderItem={(item) => (
              <PaginationItem
                {...item}
                components={{
                  previous: () => <span>{'<'} Prev</span>,
                  next: () => <span> Next {'>'}</span>,
                }}
                sx={{
                  borderRadius: 2,
                  fontSize: 14,
                  // default (numbers)
                  bgcolor: "#C4C4C4",
                  color: "#fff",
                  "&:hover": { bgcolor: appColor.greyBlue, opacity: 0.9 },

                  // selected page
                  "&.Mui-selected": {
                    bgcolor: appColor.secondery,
                    color: "#fff",
                    "&:hover": { bgcolor: appColor.secondery, opacity: 0.9 },
                  },

                  // prev/next overrides
                  "&.MuiPaginationItem-previousNext": {
                    bgcolor: "transparent",
                    color: appColor.primary,
                    "&:hover": { bgcolor: "transparent", opacity: 0.8 },
                  },
                }}
              />
            )}
          />
        </Stack>
      </Container>

      {/* Footer breadcrumbs (optional) */}
      {/* <Container maxWidth="lg" sx={{ pb: 4 }}>
        <Breadcrumbs aria-label="breadcrumb">
          <Link href="/" style={{ textDecoration: 'none' }}>Home</Link>
          <Link href="/hcp/courses" style={{ textDecoration: 'none' }}>HCP</Link>
          <Typography color="text.primary">Courses</Typography>
        </Breadcrumbs>
      </Container> */}
    </Layout>
  );
}

// ----------------- Course Card Component -----------------
function CourseCard({
  course,
  onPrimary,
  onSecondary,
  onCard,
}: {
  course: thbuster;
  onPrimary: () => void;
  onSecondary: () => void;
  onCard: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleEnter = async () => {
    if (!videoRef.current) return;
    try {
      videoRef.current.muted = true;       // allow autoplay-on-hover
      await videoRef.current.play();
      setIsPlaying(true);
    } catch {
      // autoplay might be blocked; fail silently
    }
  };

  const handleLeave = () => {
    if (!videoRef.current) return;
    videoRef.current.pause();
    videoRef.current.currentTime = 0;      // "stop" back to start
    setIsPlaying(false);
  };

  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: "0 8px 24px rgba(16,24,40,0.10)" }}
      whileTap={{ scale: 0.995 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      style={{ borderRadius: 12 }}
    >
      <Card
        elevation={0}
        sx={{
          borderRadius: 2,
          overflow: "hidden",
          bgcolor: "#fff",
          border: "1px solid",
          borderColor: "divider",
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Media area: play video on hover, pause on leave */}
        <CardActionArea
          component="div"                 // avoid button-in-button
          onClick={onCard}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          sx={{ alignSelf: "stretch" }}
        >
          <Box
            sx={{
              position: "relative",
              height: 160,
              borderRadius: 1.5,
              overflow: "hidden",
              mx: 1,
              mt: 1,
            }}
          >
            <Box
              component="video"
              ref={videoRef}
              // Use your course video/poster fields:
              src={course.video}
              poster={course.thumb}
              muted
              loop
              playsInline
              preload="metadata"
              // no controls until user plays elsewhere; this preview has none
              controls={false}
              sx={{
                width: "100%",
                height: "100%",
                display: "block",
                objectFit: "cover",
                backgroundColor: "#000",
              }}
              onEnded={() => setIsPlaying(false)}
            />

            {/* Play overlay (hidden while playing) */}
            {!isPlaying && (
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  pointerEvents: "none", // so clicks still propagate to onCard
                }}
              >
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    bgcolor: appColor.secondery,
                    display: "grid",
                    placeItems: "center",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
                  }}
                >
                  <PlayArrowIcon sx={{ color: "#fff", fontSize: 34 }} />
                </Box>
              </Box>
            )}
          </Box>
        </CardActionArea>

        <CardContent sx={{ p: 1.5, flexGrow: 1 }}>
          <Typography variant="body1" sx={{ fontWeight: 700, lineHeight: 1.35 }}>
            {course.title}
          </Typography>
        </CardContent>
      </Card>
    </motion.div>
  );
}
