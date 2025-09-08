'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Box, Breadcrumbs, Chip, Container, Typography, Grid,
  Card, CardActionArea, CardMedia, CardContent, Stack, Divider,
  List, Paper, Snackbar, Alert, IconButton
} from '@mui/material';
import IosShareIcon from '@mui/icons-material/IosShare';
import Layout from '@/components/Layout';
import LinkNext from 'next/link';
import { motion } from 'framer-motion'; // ← only new import

const appColor = { primary:'#002854', secondery:'#01778B', greyBlue:'#E9EEF5' };

type Article = { id:number; title:string; image:string; category:string; published:string; body:string[]; };
type Related = { id:number; title:string; image:string; published:string; };

const ARTICLES: Article[] = [
  {
    id: 1,
    title: 'Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD',
    image: '/images/home/latestcard/card-thumbnail-1.jpg',
    category: 'Medical News',
    published: '06/05/2025',
    body: [
      `Listen to Dr. Riccardo Ilaria’s summary from the ESC Preventive Cardiology 2025 meeting, where he highlights new therapies reshaping the management of cardiometabolic (CKM) syndrome and heart failure with mildly reduced or preserved ejection fraction (HFmrEF/HFpEF). What’s in the trials? Dive into the latest clinical trial data showing that SGLT2 inhibitors, GLP-1 receptor agonists, and nonsteroidal MRAs/finerenone can meaningfully reduce hospitalizations, kidney disease progression, and cardiovascular risk.`,
      `Hear real-world patient results and see how combining these therapies—under the care of a multidisciplinary team—can transform outcomes.`,
      `This article summarizes key findings and practical implications for clinical decision-making.`,
      `Below we explore the data behind global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD.`,
    ],
  },
];

const RELATED: Related[] = [
  { id: 2, title: 'Global and country-level frequencies of hypertriglyceridemia and combined…', image: '/images/home/latestcard/card-thumbnail-2.jpg', published: '05/05/2025' },
  { id: 3, title: 'Global and country-level frequencies of hypertriglyceridemia and combined…', image: '/images/home/latestcard/card-thumbnail-3.jpg', published: '04/05/2025' },
  { id: 4, title: 'Global and country-level frequencies of hypertriglyceridemia and combined…', image: '/images/home/latestcard/card-thumbnail-1.jpg', published: '03/05/2025' },
];

export default function NewsDetailsPage() {
  const router = useRouter();
  const params = useSearchParams();
  const idParam = Number(params.get('id') ?? 1);

  const article = React.useMemo(
    () => ARTICLES.find((a) => a.id === idParam) ?? ARTICLES[0],
    [idParam]
  );

  const [toast, setToast] = React.useState(false);

  const handleShare = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setToast(true); } catch {}
    try { if (navigator.share) await navigator.share({ title: article.title, url: window.location.href }); } catch {}
  };

  const openRelated = (rid: number) => {
    router.push(`/hcp/radar/details/?id=${rid}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Layout>
      <Container maxWidth="lg" sx={{ py: 3 }}>
        <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 1 }}>
          <Link href="/hcp/home/" style={{ textDecoration: 'none' }}>Home</Link>
          <Link href="/hcp/radar" style={{ textDecoration: 'none' }}>GEA Radar</Link>
          <Typography color="text.primary">Details</Typography>
        </Breadcrumbs>

        {/* Hero card – fade/slide in */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } }}
          whileHover={{ scale: 1.005 }}
        >
          <Card sx={{ borderRadius: 2, overflow: 'hidden', mb: 2 }}>
            <Box sx={{ position: 'relative', bgcolor: '#E7EEF7' }}>
              <CardMedia
                component="img"
                image={article.image}
                alt={article.title}
                sx={{ height: 320, objectFit: 'cover' }}
              />
            </Box>
          </Card>
        </motion.div>

        <Grid container spacing={2}>
          {/* LEFT: article body – fade in */}
          <Grid size={{ xs: 12, md: 9 }}>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut', delay: 0.05 } }}
            >
              <Paper sx={{ p: 2, borderRadius: 2, boxShadow: 'none' }}>
                <Box sx={{ left: 16, right: 16, bottom: 16, color: '#fff' }}>
                  <Chip
                    size="small"
                    label={article.category}
                    sx={{ mb: 1, bgcolor: appColor.greyBlue, color: appColor.primary, borderRadius: 5, px: 1, fontWeight: 500 }}
                  />
                  <Typography variant="h4" fontWeight={800} sx={{ lineHeight: 1.25, color: '#000' }}>
                    {article.title}
                  </Typography>
                </Box>

                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                  <Typography variant="caption" color="#000">
                    <span style={{ color: '#000', fontWeight: 'bolder' }}>Published: </span>{article.published}
                  </Typography>
                  {/* <IconButton size="small" onClick={handleShare}><IosShareIcon fontSize="small" /></IconButton> */}
                </Stack>

                {/* Paragraphs – subtle stagger */}
                <motion.div
                  initial="hidden"
                  animate="show"
                  variants={{
                    show: { transition: { staggerChildren: 0.06 } },
                  }}
                >
                  {article.body.map((p, i) => (
                    <motion.div
                      key={i}
                      variants={{
                        hidden: { opacity: 0, y: 6 },
                        show: { opacity: 1, y: 0, transition: { duration: 0.28, ease: 'easeOut' } },
                      }}
                    >
                      <Typography
                        variant="body2"
                        color="#000"
                        sx={{ mb: i === article.body.length - 1 ? 0 : 2, lineHeight: 1.8 }}
                      >
                        {p}
                      </Typography>
                    </motion.div>
                  ))}
                </motion.div>

                <Typography variant="subtitle1" fontWeight={800} sx={{ mt: 3, mb: 1, color: '#000' }}>
                  Global and country-level frequencies of hypertriglyceridemia and combined
                  hyperlipidemia in CHD
                </Typography>
                <Typography variant="body2" color="#000" sx={{ lineHeight: 1.8 }}>
                  This section highlights more detailed findings, methodology, and practical
                  considerations for clinicians looking to translate the latest evidence into practice.
                </Typography>
              </Paper>
            </motion.div>
          </Grid>

          {/* RIGHT: related – stagger in; lift on hover */}
          <Grid size={{ xs: 12, md: 3 }}>
            <Typography fontWeight={800} sx={{ mb: 1, color: appColor.primary, fontSize: 15 }}>
              Related Articles
            </Typography>

            <List disablePadding>
              <motion.div
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } } }}
              >
                {RELATED.map((r) => (
                  <motion.div
                    key={r.id}
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
                    }}
                    whileHover={{ y: -4, boxShadow: '0 10px 28px rgba(16,24,40,0.12)' }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  >
                    <Card variant="outlined" sx={{ mb: 1, borderRadius: 2, overflow: 'hidden' }}>
                      <CardActionArea component="div" sx={{ p: 0.2 }} onClick={() => openRelated(r.id)}>
                        <CardMedia src={r.image} component="img" />
                        <Box sx={{ flex: 1, minWidth: 0, p: 1 }}>
                          <Typography
                            variant="body2"
                            fontWeight={700}
                            sx={{
                              lineHeight: 1.2,
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                              color: '#000',
                            }}
                          >
                            {r.title}
                          </Typography>
                          <LinkNext href={`/hcp/radar/details/?id=${r.id}`} legacyBehavior>
                            <a
                              style={{
                                color: appColor.secondery,
                                textDecoration: 'underline',
                                textDecorationColor: appColor.secondery,
                                textUnderlineOffset: '3px',
                                textDecorationThickness: '2px',
                              }}
                            >
                              Read Article &gt;
                            </a>
                          </LinkNext>
                        </Box>
                      </CardActionArea>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </List>
          </Grid>
        </Grid>
      </Container>
    </Layout>
  );
}
