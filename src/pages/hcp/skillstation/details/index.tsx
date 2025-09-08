'use client';

import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

import Layout from '@/components/Layout';
import VideoWithOverlay from '@/components/Widgets/VideoComp';
import { appColor } from '@/constant/colors';

// MUI
import {
  Alert,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import Grid2 from '@mui/material/Grid';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LockIcon from '@mui/icons-material/Lock';
import PlayCircleFilledWhiteIcon from '@mui/icons-material/PlayCircleFilledWhite';
import BookmarkIcon from '@mui/icons-material/Bookmark';

// Framer Motion (typed)
import { motion, type Variants, easeOut } from 'framer-motion';

const heroFade: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
};

const gridStagger: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.12 },
  },
};

const itemRise: Variants = {
  hidden: { opacity: 0, y: 12, scale: 0.99 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease: easeOut } },
};

const modulesData = [
  {
    id: 1,
    title: 'Innovative Approaches to Managing CKM Syndrome and HFmrEF/HFpEF',
    videoUrl:
      'https://res.cloudinary.com/diabafricapro/video/upload/v1755000214/MedInteract/zbysxkyi4nnbs5umtel7.mp4',
    thumbnail: '/images/courses/thumbnail.png',
    description: 'This module covers innovative treatment strategies for CKM Syndrome.',
  },
  {
    id: 2,
    title: 'Personalized Therapy in Heart Failure Management',
    videoUrl:
      'https://res.cloudinary.com/medcon-dam/video/upload/v1738646434/Mobile_Banner_Slide_xuay6u.mp4',
    thumbnail: '/images/courses/thumbnail2.png',
    description: 'This module explains how to tailor therapies to individual patient needs.',
  },
  {
    id: 3,
    title: 'Future Directions in Heart Disease Research',
    videoUrl:
      'https://res.cloudinary.com/medcon-dam/video/upload/v1751272891/MedInteract/c20xlitlqnnw9nwolr7h.mp4',
    thumbnail: '/images/courses/thumbnail3.png',
    description: 'This module highlights the latest research and upcoming treatments.',
  },
];

const lectures = [
  'Introducing insulin in Type 2 Diabetes Mellitus patients',
  'Reaching glycemic targets with basal insulin – is it enough?',
  'Barriers for adherence to insulin therapy and practical guidelines to overcome barriers',
];

const goals = [
  `Acquire a knowledge of the varied types and methods of insulin initiation strategies available
   for patients with T2D and recognize intensification options for patient with diabetes based on
   international guidelines`,
  `Highlight insights from current guidelines to initiate insulin for achieving glycemic control
   and minimizing the incidence of complications`,
  `List common physician and patient barriers to adherence of insulin therapy`,
  `Focus on patient education to help patients recognize the ease and comfort with which insulins
   can be incorporated into treatment regimens`,
];

export default function CourseDetails() {
   const searchParams = useSearchParams();
  const id = searchParams.get('id');

  const [startCourse, setStartCourse] = useState(false); // set to false if you want the hero first
  const [selectedModuleIndex, setSelectedModuleIndex] = useState(0);
  const [completedModules, setCompletedModules] = useState<number[]>([]);

  useEffect(() => {
    // hook for future persistence (localStorage/API)
  }, []);

  if (!id) return null;

  const selectedModule = modulesData[selectedModuleIndex];

  const isModuleCompleted = (moduleId: number) => completedModules.includes(moduleId);
  const isModuleAccessible = (index: number) => (index === 0 ? true : completedModules.includes(modulesData[index - 1].id));
  const isCurrentModuleCompleted = isModuleCompleted(selectedModule.id);
  const allModulesCompleted = completedModules.length === modulesData.length;

  const handleStart = () => setStartCourse(true);

  const handleMarkAsComplete = () => {
    const moduleId = modulesData[selectedModuleIndex].id;
    if (!completedModules.includes(moduleId)) {
      setCompletedModules((prev) => [...prev, moduleId]);
    }
  };

  return (
    <Layout>
      <Container maxWidth="lg" sx={{ py: 5, bgcolor: '#fff' }}>
        {/* Breadcrumb + Title */}
        <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 1 }}>
          <Link href="/hcp/home" style={{ textDecoration: 'none' }}>
            Home
          </Link>
          <Link href="/hcp/skillstation" style={{ textDecoration: 'none' }}>
            Skillstation
          </Link>
        </Breadcrumbs>

        <Typography variant="h5" fontWeight={700} sx={{ mb: 1, color: '#000' }}>
          Innovative Approaches to Managing CKM Syndrome and HFmrEF/HFpEF
        </Typography>

        <Divider sx={{ my: 2 }} />

        {/* Hero or Player */}
        {!startCourse ? (
          <motion.div variants={heroFade} initial="hidden" animate="visible">
            <Grid2 container spacing={3}>
              {/* Left: Hero Image */}
              <Grid2 size={{ xs: 12, lg: 9 }}>
                <Card variant="outlined" sx={{ borderRadius: 2, overflow: 'hidden', height: '100%' }}>
                  <CardMedia
                    component="img"
                    image="/images/courses/thumbnail.png"
                    alt="Course cover"
                    sx={{ height: { xs: 220, md: 310 }, objectFit: 'cover' }}
                  />
                </Card>
              </Grid2>

              {/* Right: Facts & Start */}
              <Grid2 size={{ xs: 12, lg: 3 }}>
                <Stack spacing={2}>
                  <MetaTile
                    icon={
                      <Box
                        sx={{
                          width: 50,
                          height: 50,
                          bgcolor: appColor.secondery,
                          borderRadius: 1,
                          alignContent:"center",
                          justifyItems:"center"
                        }}
                      >
                        <Image src="/icons/module.svg" alt="module"  width={25} height={25} style={{margin:"auto"}} />
                      </Box>
                    }
                    title="Module:"
                    subtitle="3 sessions"
                  />
                  <MetaTile
                    icon={
                      <Box
                        sx={{
                          width: 50,
                          height: 50,
                          bgcolor: appColor.secondery,
                          borderRadius: 1,
                          alignContent:"center",
                          justifyItems:"center" 
                        }}
                      >
                        <Image src="/icons/length.svg" alt="length"  width={20} height={25} style={{margin:"auto"}} />
                      </Box>
                    }
                    title="Length:"
                    subtitle="1 hour module"
                  />
                  <MetaTile
                    icon={
                      <Box
                        sx={{
                          width: 50,
                          height: 50,
                          bgcolor: appColor.secondery,
                          borderRadius: 1,
                          alignContent:"center",
                          justifyItems:"center"
                        }}
                      >
                        <Image src="/icons/verified_white.svg" alt="verified"  width={25} height={25}  style={{margin:"auto"}}/>
                      </Box>
                    }
                    title="CME Points:"
                    subtitle="1 CME point"
                  />

                  <Stack direction="row" spacing={1} alignItems="center">
                    <Link href="/" aria-label="save course">
                      <Box
                        sx={{
                          width: 60,
                          minHeight: 56,
                          bgcolor: '#E8E8E8',
                          borderRadius: 2,
                          display: 'grid',
                          placeItems: 'center',
                        }}
                      >
                        <BookmarkIcon sx={{ color: '#C4C4C4', fontSize: 30 }} />
                      </Box>
                    </Link>

                    <Button
                      variant="contained"
                      size="large"
                      onClick={handleStart}
                      sx={{
                        flex: 1,
                        minHeight: 56,
                        borderRadius: 2,
                        fontSize: 15,
                        fontWeight: 700,
                        bgcolor: appColor.secondery,
                        '&:hover': { bgcolor: appColor.secondery },
                      }}
                    >
                      START COURSE
                    </Button>
                  </Stack>
                </Stack>
              </Grid2>
            </Grid2>
          </motion.div>
        ) : (
          <motion.div variants={gridStagger} initial="hidden" animate="visible">
            <Grid2 container spacing={4}>
              {/* Left: Player */}
              <Grid2 size={{ xs: 12, lg: 8 }}>
                <motion.div variants={itemRise}>
                  <Stack spacing={2}>
                    {/* Meta chips */}
                    <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
                      <Chip
                        icon={<Image src="/icons/timer.svg" width={15} height={15} alt="time" />}
                        label="20 mins"
                        variant="outlined"
                        sx={{ border: 'none', fontSize: 16, color: appColor.primary }}
                      />
                      <Chip
                        icon={<Image src="/icons/accredited.svg" width={25} height={25} alt="accredited" />}
                        label="CPD accredited"
                        variant="outlined"
                        sx={{ border: 'none', fontSize: 16, color: appColor.primary }}
                      />
                    </Stack>

                    {/* Video with overlay play */}
                    <VideoWithOverlay src={selectedModule.videoUrl} poster={selectedModule.thumbnail} height={350} />

                    {/* Complete Button */}
                    <Stack direction="row" justifyContent="flex-start">
                      <Button
                        variant="contained"
                        onClick={handleMarkAsComplete}
                        disabled={isCurrentModuleCompleted}
                        startIcon={isCurrentModuleCompleted ? <CheckCircleIcon /> : undefined}
                        sx={{
                          borderRadius: 2,
                          bgcolor: appColor.secondery,
                          fontSize: 16,
                          textTransform: 'none',
                          '&:hover': { bgcolor: appColor.secondery },
                        }}
                      >
                        {isCurrentModuleCompleted ? 'Completed' : 'Mark as Complete'}
                      </Button>
                    </Stack>

                    {/* Description */}
                    <Card variant="outlined" sx={{ borderRadius: 2 }}>
                      <CardContent>
                        <Typography variant="h6" fontWeight={700} gutterBottom>
                          {selectedModule.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {selectedModule.description}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Stack>
                </motion.div>
              </Grid2>

              {/* Right: Modules & Quiz */}
              <Grid2 size={{ xs: 12, lg: 4 }}>
                <motion.div variants={itemRise}>
                  <Stack spacing={2}>
                    <Typography sx={{ color: '#000', fontSize: 17 }} fontWeight={700}>
                      Modules
                    </Typography>

                    <Paper sx={{ borderRadius: 2, border: 'none', boxShadow: 'none' }}>
                      <List disablePadding>
                        {modulesData.map((mod, index) => {
                          const accessible = isModuleAccessible(index);
                          const selected = selectedModuleIndex === index;
                          const completed = isModuleCompleted(mod.id);

                          return (
                            <ListItemButton
                              key={mod.id}
                              onClick={() => accessible && setSelectedModuleIndex(index)}
                              disabled={!accessible}
                              selected={selected}
                              sx={{
                                border: '1px solid #C4C4C4',
                                borderRadius: 3,
                                m: 0.5,
                                alignItems: 'flex-start',
                                transition: 'transform 180ms ease',
                                bgcolor: completed ? appColor.primary :accessible?appColor.secondery: '#fff',
                                '&:hover': { transform: 'translateY(-2px)',bgcolor:"#969696" },
                                '&.Mui-selected': {
                                  bgcolor: appColor.secondery,
                                  color: '#fff',
                                  '& .MuiListItemIcon-root': { color: '#fff' },
                                  '&:hover': { bgcolor: appColor.secondery },
                                },
                              }}
                            >
                              <ListItemIcon sx={{ minWidth: 36 }}>
                                {accessible ? (
                                  completed ? (
                                    <CheckCircleIcon sx={{ color: '#fff' }} />
                                  ) : (
                                    <PlayCircleFilledWhiteIcon sx={{ color: '#fff' }} />
                                  )
                                ) : (
                                  <LockIcon color="disabled" />
                                )}
                              </ListItemIcon>
                              <ListItemText
                                primary={`Module ${mod.id}:`}
                                secondary={mod.title}
                                sx={{":hover":{
                                  color:"red",
                                }}}
                                primaryTypographyProps={{
                                  fontWeight: 700,
                                  color: accessible ? (completed ? '#fff' : '#fff') : '#000',
                                }}
                                secondaryTypographyProps={{
                                  variant: 'body2',
                                  color: accessible ? (completed ? '#fff' : '#fff') : '#000',
                                }}
                              />
                            </ListItemButton>
                          );
                        })}
                      </List>
                    </Paper>

                    <Divider sx={{ pt: 4 }} />

                    <Typography sx={{ color: '#000', fontSize: 16 }} fontWeight={700}>
                      Quiz / Clinical Case
                    </Typography>

                    {allModulesCompleted ? (
                      <Button
                        variant="outlined"
                        onClick={() => {
                          console.log('Navigate to Quiz');
                        }}
                        sx={{
                          borderRadius: 2,
                          borderColor: 'grey.500',
                          color: 'grey.700',
                          '&:hover': { borderColor: 'grey.700', bgcolor: 'grey.100' },
                        }}
                      >
                        Start Quiz / Clinical Case
                      </Button>
                    ) : (
                      <Alert
                        severity="info"
                        variant="outlined"
                        sx={{
                          borderColor: 'grey.500',
                          color: 'grey.700',
                          bgcolor: 'transparent',
                          '& .MuiAlert-icon': { color: 'grey.500' },
                        }}
                      >
                        Complete all modules to unlock quiz.
                      </Alert>
                    )}
                  </Stack>
                </motion.div>
              </Grid2>
            </Grid2>
          </motion.div>
        )}

        <Divider sx={{ my: 2, bgcolor: appColor.primary, opacity: 0.5 }} />

        {/* Intro sections (only when course not started) */}
        {!startCourse && (
          <motion.div variants={gridStagger} initial="hidden" animate="visible">
            <motion.div variants={itemRise}>
              <Box sx={{ bgcolor: '#F5F7FA', p: 2, borderRadius: 2 }}>
                <Section title="Introduction" isTopPadding={false}>
                  <Typography variant="body2" lineHeight={1.8} sx={{ color: '#000', fontSize: 13 }}>
                    This module focuses on the significance of timely insulin initiation to achieve optimal glycemic
                    control and the importance of insulin in managing patients with Type 2 Diabetes (T2D). Insulin
                    initiation can arrest the progressive decline of beta cell function leading to a substantial
                    reduction in HbA1c and longer complication-free survival for patients with T2D. An array of insulin
                    types such as basal, premix and post‑prandial insulins, along with their initiation and
                    intensification strategies have been discussed in the module. Furthermore, barriers to adherence of
                    insulin therapy and methods to overcome these barriers to avoid treatment burden have also been
                    highlighted.
                  </Typography>
                </Section>
              </Box>
            </motion.div>

            <motion.div variants={itemRise}>
              <Section title="This educational course consists of the following lecture:">
                <Stack component="ol" spacing={0.5} sx={{ pl: 2 }}>
                  {lectures.map((text, i) => (
                    <Typography key={i} component="li" sx={{ color: '#000', fontSize: 13 }}>
                      {i + 1}. {text}
                    </Typography>
                  ))}
                </Stack>
              </Section>
            </motion.div>

            <motion.div variants={itemRise}>
              <Section title="After watching the presentation, the learner should be able to:">
                <Stack component="ul" spacing={0.5} sx={{ pl: 2 }}>
                  {goals.map((text, i) => (
                    <Typography key={i} component="li" sx={{ color: '#000', fontSize: 13 }}>
                      • {text}
                    </Typography>
                  ))}
                </Stack>
              </Section>
            </motion.div>

            <Divider sx={{ my: 3 }} />

            <motion.div variants={itemRise}>
              <Typography sx={{ color: '#000', fontSize: 15, mb: 2 }} fontWeight={700} textTransform="uppercase">
                Expert Faculty:
              </Typography>

              <Grid2 container spacing={3}>
                {[1, 2, 3].map((i) => (
                  <Grid2 key={i} size={{ xs: 12, md: 6 }}>
                    <Stack direction="row" spacing={2} alignItems="flex-start">
                      <Box
                        component="img"
                        src={`/images/courses/fac-${i}.png`}
                        alt={`Faculty ${i}`}
                        sx={{ width: 80, height: 80, borderRadius: 1, objectFit: 'cover' }}
                      />
                      <Box>
                        {i === 1 && (
                          <>
                            <Typography sx={{ color: '#000', fontSize: 13 }} fontWeight={700}>
                              Dr. Cecilin Kootin-Sanwu
                            </Typography>
                            <Typography sx={{ color: '#000', fontSize: 11 }}>Endocrinologist</Typography>
                            <Typography sx={{ color: '#000', fontSize: 11 }} display="block">
                              Greater Accra Regional Hospital, Ghana
                            </Typography>
                          </>
                        )}
                        {i === 2 && (
                          <>
                            <Typography sx={{ color: '#000', fontSize: 13 }} fontWeight={700}>
                              Prof. Rabstone Kolawole
                            </Typography>
                            <Typography sx={{ color: '#000', fontSize: 11 }}>
                              Consultant Physician/Endocrinologist
                            </Typography>
                            <Typography sx={{ color: '#000', fontSize: 11 }} display="block">
                              Obafemi Awolowo University Teaching Hospital
                            </Typography>
                            <Typography sx={{ color: '#000', fontSize: 11 }} display="block">
                              Osun state, Nigeria
                            </Typography>
                          </>
                        )}
                        {i === 3 && (
                          <>
                            <Typography sx={{ color: '#000', fontSize: 13 }} fontWeight={700}>
                              Dr. Chinooo Ekwueme
                            </Typography>
                            <Typography sx={{ color: '#000', fontSize: 11 }} display="block">
                              Consultant Endocrinologist,
                            </Typography>
                            <Typography sx={{ color: '#000', fontSize: 11 }} display="block">
                              Federal Medical Center,
                            </Typography>
                            <Typography sx={{ color: '#000', fontSize: 11 }} display="block">
                              Abuja, Nigeria
                            </Typography>
                          </>
                        )}
                      </Box>
                    </Stack>
                  </Grid2>
                ))}
              </Grid2>
            </motion.div>

            <Divider sx={{ my: 3 }} />

            <motion.div variants={itemRise}>
              <Section title="Target Audience:">
                <Typography sx={{ color: '#000', fontSize: 13 }} lineHeight={1.8}>
                  This educational activity is designed for general practitioners, family physicians, endocrinologists,
                  diabetologists, cardiologists and other healthcare professionals with an interest in the management of
                  type 2 diabetes in adults.
                </Typography>
              </Section>
            </motion.div>

            <motion.div variants={itemRise}>
              <Box sx={{ mt: 4, bgcolor: appColor.secondery, color: '#fff', p: 2, borderRadius: 2 }}>
                <Typography sx={{ color: '#fff', fontSize: 15 }} fontWeight={700}>
                  CME Accreditation:
                </Typography>
                <Typography sx={{ color: '#fff', fontSize: 13 }}>
                  This module has been approved by the CPD Certification Service for 1 CPD credit.
                </Typography>
              </Box>
            </motion.div>
          </motion.div>
        )}
      </Container>
    </Layout>
  );
}

/* ------- Small helpers ------- */

function MetaTile({ icon, title, subtitle }: { icon: React.ReactNode; title: string; subtitle: string }) {
  return (
    <Paper variant="outlined" sx={{ p: 1, borderRadius: 2 }}>
      <Stack direction="row" spacing={2} alignItems="center">
        {icon}
        <Box>
          <Typography variant="subtitle1" fontWeight={700}>
            {title}
          </Typography>
          <Typography variant="body1">{subtitle}</Typography>
        </Box>
      </Stack>
    </Paper>
  );
}

function Section({
  title,
  children,
  isTopPadding = true,
}: {
  title: string;
  children: React.ReactNode;
  isTopPadding?: boolean;
}) {
  return (
    <Box sx={{ mt: isTopPadding ? 4 : 0 }}>
      <Typography fontWeight={700} sx={{ mb: 1.5, color: '#000', fontSize: 15 }}>
        {title}
      </Typography>
      <Divider sx={{ mb: 2 }} />
      {children}
    </Box>
  );
}
