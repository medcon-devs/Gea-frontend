'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Box,
  Breadcrumbs,
  Chip,
  Container,
  Stack,
  Typography,
  Card,
  CardContent,
  CardMedia,
  CardActionArea,
  Button,
  List,
  ListItemButton,
  ListItemText,
  Divider,
  Pagination,
  PaginationItem,
  useMediaQuery,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import Layout from '@/components/Layout';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import NewspaperIcon from '@mui/icons-material/Newspaper';
import { motion, AnimatePresence, type Variants, easeOut } from 'framer-motion';
import { appColor } from '@/constant/colors';

const MBox = motion(Box);
const MCard = motion(Card);
const MStack = motion(Stack);
const MImg = motion.img;


type Category = 'All Topics' | 'Diabetes' | 'Cardiovascular Health';

type NewsItem = {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  href: string;
  badge?: string;
  category: Category;
};

/* --- Featured --- */
const featuredMain: NewsItem = {
  id: 1,
  title:
    'Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD',
  excerpt:
    'Learn about new insights from global and country-level analyses exploring the prevalence and burden of hypertriglyceridemia...',
  image: '/images/home/latestcard/card-thumbnail-1.jpg',
  date: '06/05/2025',
  href: '/hcp/news/details/?id=1',
  badge: 'Medical News',
  category: 'Cardiovascular Health',
};

const featuredSide: NewsItem[] = [
  {
    id: 2,
    title: 'Global and country-level frequencies of hypertriglyceridemia and combined...',
    excerpt: '',
    image: '/images/home/latestcard/card-thumbnail-2.jpg',
    date: '05/05/2025',
    href: '/hcp/news/details/?id=2',
    category: 'Diabetes',
  },
  {
    id: 3,
    title: 'Global and country-level frequencies of hypertriglyceridemia and combined...',
    excerpt: '',
    image: '/images/home/latestcard/card-thumbnail-3.jpg',
    date: '04/05/2025',
    href: '/hcp/news/details/?id=3',
    category: 'Cardiovascular Health',
  },
];

/* --- Sidebar categories --- */
const categories: Category[] = ['All Topics', 'Diabetes', 'Cardiovascular Health'];

/* --- Grid items (mock data) --- */
const gridItems: NewsItem[] = Array.from({ length: 15 }).map((_, i) => {
  const cat: Category = i % 2 === 0 ? 'Diabetes' : 'Cardiovascular Health';
  return {
    id: 100 + i,
    title:
      'Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD',
    excerpt:
      'Learn about new insights from global and country-level analyses exploring the prevalence and burden of hypertriglyceridemia and combined hyperlipidemia in coronary heart disease. This article summarizes key findings and practical implications for clinical decision-making.',
    image: `/images/home/latestcard/card-thumbnail-${(i % 3) + 1}.jpg`,
    date: 'Published: 05/05/2025',
    href: `/hcp/news/details/?id=${100 + i}`,
    badge: 'Medical News',
    category: cat,
  };
});

/* ---------------- Animations ---------------- */
const heroFade: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
};

const sideFade: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: easeOut } },
};

const gridStagger: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.12 } },
};

const cardIn: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.32, ease: easeOut } },
  exit: { opacity: 0, y: 8, scale: 0.98, transition: { duration: 0.2 } },
};

export default function RadarListingPage() {
  const router = useRouter();

  // Category + pagination
  const [selectedCategory, setSelectedCategory] = React.useState<Category>('All Topics');
  const [page, setPage] = React.useState(1);
  const ITEMS_PER_PAGE = 12; // 3 x 4 grid
  const isWide = useMediaQuery('(min-width:1150px)');

  // Filter by category
  const filtered = React.useMemo(
    () => (selectedCategory === 'All Topics' ? gridItems : gridItems.filter((i) => i.category === selectedCategory)),
    [selectedCategory]
  );

  // Pagination math
  const pageCount = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  React.useEffect(() => {
    setPage((p) => Math.min(p, pageCount));
  }, [pageCount]);

  const paginated = React.useMemo(
    () => filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE),
    [filtered, page]
  );

  const handleOpen = (id: number) => router.push(`/hcp/radar/details/?id=${id}`);

  return (
    <Layout>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Breadcrumbs */}
        <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 1 }}>
          <Link href="/hcp/home" style={{ textDecoration: 'none' }}>Home</Link>
          <Typography color="text.primary">GEA-Radar</Typography>
        </Breadcrumbs>

        {/* Title */}
        <MStack
          direction="row"
          spacing={1}
          alignItems="center"
          sx={{ mb: 2 }}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <Box
            sx={{
              width: 28,
              height: 28,
              borderRadius: 0.5,
              bgcolor: appColor.secondery,
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
              NEWS
            </Typography>
          </Box>
          <Typography variant="h4" fontWeight={800} sx={{ color: appColor.primary }}>
            Stay Informed with GEA-Radar
          </Typography>
        </MStack>

        {/* Hero grid */}
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid size={{ xs: 12, md: isWide ? 8 : 12 }}>
            <MCard
              variants={heroFade}
              initial="hidden"
              animate="visible"
              sx={{ borderRadius: 2, overflow: 'hidden', position: 'relative', height: 370 }}
              whileHover={{ y: -2, boxShadow: '0 10px 28px rgba(2,22,58,0.12)' }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            >
              <CardActionArea component="div"  sx={{ height: '100%' }}>
                {/* Subtle zoom on hover */}
                <MImg
                //   component="img"
                  src={featuredMain.image}
                  alt={featuredMain.title}
                  initial={{ scale: 1.02 }}
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.6, ease: easeOut }}
                  style={{ height: '100%', width: '100%', objectFit: 'cover', display: 'block' }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(0,0,0,0.0) 40%, rgba(0,0,0,0.7) 100%)',
                  }}
                />
                <Box sx={{ position: 'absolute', left: 16, right: 16, bottom: 16, color: '#fff' }}>
                  <Box
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      px: 1.5,
                      py: 0.5,
                      bgcolor: '#707070',
                      color: '#fff',
                      borderRadius: 4,
                      width: 'fit-content',
                      mb: 1,
                      fontSize: 10,
                    }}
                  >
                    {featuredMain.category}
                  </Box>
                  <Typography variant="h5" fontWeight={800} sx={{ mb: 1, lineHeight: 1.25 }}>
                    {featuredMain.title}
                  </Typography>
                  <Typography variant="body2">Published: {featuredMain.date}</Typography>
                </Box>
              </CardActionArea>
            </MCard>
          </Grid>

          <Grid size={{ xs: 12, md: isWide ? 4 : 12 }}>
            <Stack spacing={2} sx={{ height: '100%' }} direction={{ xs: 'column', md: isWide ? 'column' : 'row' }}>
              {featuredSide.map((it, idx) => (
                <MCard
                  key={it.id}
                  variants={sideFade}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 0.1 + idx * 0.06 }}
                  sx={{ borderRadius: 2, overflow: 'hidden', position: 'relative', flex: 1 }}
                  whileHover={{ y: -2, boxShadow: '0 10px 24px rgba(2,22,58,0.10)' }}
                >
                  <CardActionArea component="div" onClick={() => handleOpen(it.id)} sx={{ height: '100%' }}>
                    <MImg
                    //   component="img"
                      src={it.image}
                      alt={it.title}
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.5 }}
                      style={{ height: '100%', width: '100%', objectFit: 'cover', display: 'block' }}
                    />
                    <Box
                      sx={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(180deg, rgba(0,0,0,0.0) 40%, rgba(0,0,0,0.7) 100%)',
                      }}
                    />
                    <Box sx={{ position: 'absolute', left: 12, right: 12, bottom: 12, color: '#fff' }}>
                      <Typography
                        variant="subtitle2"
                        fontWeight={800}
                        sx={{
                          lineHeight: 1.2,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {it.title}
                      </Typography>
                      <Typography variant="caption" sx={{ opacity: 0.85 }}>
                        Published: {it.date}
                      </Typography>
                    </Box>
                  </CardActionArea>
                </MCard>
              ))}
            </Stack>
          </Grid>
        </Grid>

        {/* Body */}
        <Grid container spacing={2}>
          {/* Left rail */}
          <Grid size={{ xs: 12, md:isWide? 3:12 }}>
            <Box bgcolor={appColor.greyBlue} sx={{ borderRadius: 3 }}>
              <Typography
                variant="subtitle1"
                fontWeight={800}
                sx={{ px: 2, pt: 2, fontSize: 20, mb: 1, color: appColor.primary }}
              >
                Categories:
              </Typography>

              {/* Animated category selection pill (shared layout) */}
              <List dense sx={{ p: 0.75, bgcolor: appColor.greyBlue, borderRadius: 2, position: 'relative' }}>
                {categories.map((c) => {
                  const selected = selectedCategory === c;
                  return (
                    <Box key={c} sx={{ position: 'relative', mb: 0.5 }}>
                      {selected && (
                        <motion.span
                          layoutId="catHighlight"
                          style={{
                            position: 'absolute',
                            inset: 0,
                            borderRadius: 12,
                            background: 'rgba(1, 119, 139, 0.12)',
                          }}
                          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                        />
                      )}
                      <ListItemButton
                        selected={selected}
                        onClick={() => {
                          setSelectedCategory(c);
                          setPage(1);
                        }}
                        sx={{
                          position: 'relative',
                          borderRadius: 1.5,
                          color: appColor.primary,
                          zIndex: 1,
                          '&.Mui-selected': { color: appColor.secondery },
                          '&:hover': { bgcolor: 'transparent' },
                        }}
                      >
                        <PlayArrowIcon sx={{ mr: 1, color: selected ? appColor.secondery : appColor.primary }} />
                        <ListItemText
                          primary={c}
                          primaryTypographyProps={{ fontSize: 15, fontWeight: selected ? 700 : 500 }}
                        />
                      </ListItemButton>
                    </Box>
                  );
                })}
              </List>
            </Box>
          </Grid>

          {/* Card grid */}
          <Grid size={{ xs: 12, md:isWide? 9:12 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedCategory}-${page}`}
                variants={gridStagger}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, y: 8, transition: { duration: 0.2 } }}
              >
                <Grid container spacing={2}>
                  {paginated.map((item) => (
                    <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.id}>
                      <motion.div variants={cardIn} whileHover={{ y: -4 }} transition={{ type: 'spring', damping: 22 }}>
                        <Card
                          variant="outlined"
                          sx={{
                            borderRadius: 2,
                            overflow: 'hidden',
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            boxShadow: '0 0 0 rgba(0,0,0,0)',
                          }}
                        >
                          {/* Media with hover zoom */}
                          <CardActionArea component="div" onClick={() => handleOpen(item.id)} sx={{ alignSelf: 'stretch' }}>
                            {/* <MBox
                              component="img"
                              src={item.image}
                              alt={item.title}
                              whileHover={{ scale: 1.04 }}
                              transition={{ duration: 0.35 }}
                              sx={{ height: 130, width: '100%', objectFit: 'cover', display: 'block' }}
                            /> */}
                          </CardActionArea>

                          {/* Content */}
                          <CardContent sx={{ flexGrow: 1 }}>
                            {/* Category pill */}
                            <Box display="flex" mb={1} alignItems="center">
                              <NewspaperIcon sx={{ color: appColor.primary, fontSize: 14 }} />
                              <Typography sx={{ color: appColor.primary, fontSize: 10, ml: 0.5 }}>
                                {item.category}
                              </Typography>
                            </Box>

                            <Typography
                              variant="subtitle2"
                              fontWeight={800}
                              sx={{
                                mb: 1,
                                lineHeight: 1.2,
                                color: '#111',
                                display: '-webkit-box',
                                WebkitBoxOrient: 'vertical',
                                WebkitLineClamp: 2,
                                overflow: 'hidden',
                              }}
                            >
                              {item.title}
                            </Typography>

                            <Typography
                              variant="body2"
                              color="text.secondary"
                              sx={{
                                mb: 0.5,
                                display: '-webkit-box',
                                WebkitBoxOrient: 'vertical',
                                WebkitLineClamp: 4,
                                overflow: 'hidden',
                              }}
                            >
                              {item.excerpt}
                            </Typography>

                            <Typography variant="caption" color="text.secondary">
                              {item.date}
                            </Typography>
                          </CardContent>

                          <Box sx={{ px: 1.25, pb: 1.25 }}>
                            <Button
                              size="small"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleOpen(item.id);
                              }}
                              sx={{
                                textTransform: 'none',
                                borderRadius: 4,
                                bgcolor: appColor.greyBlue,
                                px: 2,
                                color: appColor.primary,
                                '&:hover': { bgcolor: '#dbe5f0' },
                              }}
                            >
                              Read Full Article
                            </Button>
                          </Box>
                        </Card>
                      </motion.div>
                    </Grid>
                  ))}
                </Grid>
              </motion.div>
            </AnimatePresence>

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
                      next: () => <span>Next {'>'}</span>,
                    }}
                    sx={{
                      borderRadius: 2,
                      fontSize: 14,
                      bgcolor: '#C4C4C4',
                      color: '#fff',
                      '&:hover': { bgcolor: appColor.greyBlue, opacity: 0.9 },
                      '&.Mui-selected': {
                        bgcolor: appColor.secondery,
                        color: '#fff',
                        '&:hover': { bgcolor: appColor.secondery, opacity: 0.9 },
                      },
                      '&.MuiPaginationItem-previousNext': {
                        bgcolor: 'transparent',
                        color: appColor.primary,
                        '&:hover': { bgcolor: 'transparent', opacity: 0.8 },
                      },
                    }}
                  />
                )}
              />
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Layout>
  );
}
