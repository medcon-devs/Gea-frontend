'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '@/components/Layout';
import { appColor } from '@/constant/colors';

import {
  Box, Breadcrumbs, Container, Divider, IconButton, Stack, Typography, Paper,
  List, Slider, Tooltip, Snackbar, Alert, Card, CardActionArea, CardMedia,
} from '@mui/material';
import Grid2 from '@mui/material/Grid';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import VisibilityIcon from '@mui/icons-material/Visibility';
import IosShareIcon from '@mui/icons-material/IosShare';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import FullscreenIcon from '@mui/icons-material/Fullscreen';
import FullscreenExitIcon from '@mui/icons-material/FullscreenExit';
import Replay10Icon from '@mui/icons-material/Replay10';
import Forward10Icon from '@mui/icons-material/Forward10';
import { motion, type Variants, easeOut } from 'framer-motion';
import { useRouter } from 'next/navigation';

type Episode = {
  id: number;
  title: string;
  videoUrl: string;
  poster: string;
  duration: string;
  views?: string;
};

const heroFade: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
};
const listStagger: Variants = { hidden: { opacity: 1 }, visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.12 } } };
const itemIn: Variants = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.28, ease: easeOut } } };

const upNext: Episode[] = [
  { id: 2, title: 'Global and country-level frequencies of hypertriglyceridemia', videoUrl: 'https://res.cloudinary.com/diabafricapro/video/upload/v1755000214/MedInteract/zbysxkyi4nnbs5umtel7.mp4', poster: '/images/home/latestcard/card-thumbnail-1.jpg', duration: '08:31', views: '13.4k' },
  { id: 3, title: 'Combined hyperlipidemia in CHD: what clinicians should know', videoUrl: 'https://res.cloudinary.com/medcon-dam/video/upload/v1738646434/Mobile_Banner_Slide_xuay6u.mp4', poster: '/images/home/latestcard/card-thumbnail-2.jpg', duration: '06:12', views: '9.1k' },
  { id: 4, title: 'Managing risk in HFmrEF/HFpEF: latest updates', videoUrl: 'https://res.cloudinary.com/medcon-dam/video/upload/v1751272891/MedInteract/c20xlitlqnnw9nwolr7h.mp4', poster: '/images/home/latestcard/card-thumbnail-3.jpg', duration: '07:45', views: '7.8k' },
];

function formatTime(s: number) {
  if (!isFinite(s)) return '00:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
}

/** Vendor-prefixed fullscreen helpers without `any` */
interface DocumentWithFullscreen extends Document {
  webkitExitFullscreen?: () => Promise<void> | void;
  mozCancelFullScreen?: () => Promise<void> | void;
  msExitFullscreen?: () => Promise<void> | void;
  webkitFullscreenElement?: Element | null;
  mozFullScreenElement?: Element | null;
  msFullscreenElement?: Element | null;
}
interface WebKitHTMLVideoElement extends HTMLVideoElement {
  webkitEnterFullscreen?: () => void; // iOS Safari
  webkitExitFullscreen?: () => void;
}

export default function CoursePodcastPage() {
  const [current] = useState<Episode>({
    id: 1,
    title: 'Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD',
    videoUrl: 'https://res.cloudinary.com/diabafricapro/video/upload/v1755000214/MedInteract/zbysxkyi4nnbs5umtel7.mp4',
    poster: '/images/courses/thumbnail.png',
    duration: '08:31',
    views: '13.4k',
  });

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hovering, setHovering] = useState(false);

  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [curTime, setCurTime] = useState(0);
  const [durTime, setDurTime] = useState(0);

  const [toastOpen, setToastOpen] = useState(false);
  const router = useRouter();

  useEffect(() => { if (videoRef.current) videoRef.current.muted = muted; }, [muted]);
  useEffect(() => { if (videoRef.current) videoRef.current.volume = volume; }, [volume]);

  // set src directly; force (re)load for metadata
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    try {
      setCurTime(0);
      setDurTime(0);
      el.pause();
      el.src = current.videoUrl;
      el.load();
    } catch {}
  }, [current.videoUrl]);

  const attachVideoEl = useCallback((node: HTMLVideoElement | null) => {
    if (!node) { videoRef.current = null; return; }
    videoRef.current = node;

    const updateDuration = () => {
      const d = node.duration;
      if (Number.isFinite(d) && d > 0) setDurTime(d);
    };
    const updateTime = () => setCurTime(node.currentTime || 0);

    node.addEventListener('loadedmetadata', updateDuration);
    node.addEventListener('durationchange', updateDuration);
    node.addEventListener('canplay', updateDuration);
    node.addEventListener('timeupdate', updateTime);

    let tries = 0;
    const id = window.setInterval(() => {
      if (Number.isFinite(node.duration) && node.duration > 0) {
        setDurTime(node.duration);
        window.clearInterval(id);
      } else if (++tries > 25) {
        window.clearInterval(id);
      }
    }, 200);

    return () => {
      node.removeEventListener('loadedmetadata', updateDuration);
      node.removeEventListener('durationchange', updateDuration);
      node.removeEventListener('canplay', updateDuration);
      node.removeEventListener('timeupdate', updateTime);
      window.clearInterval(id);
    };
  }, []);

  // fullscreen tracking (no `any`)
  useEffect(() => {
    const onChange: EventListener = () => {
      const d = document as DocumentWithFullscreen;
      const fsEl =
        document.fullscreenElement ||
        d.webkitFullscreenElement ||
        d.mozFullScreenElement ||
        d.msFullscreenElement ||
        null;
      setIsFullscreen(!!fsEl);
    };

    document.addEventListener('fullscreenchange', onChange);

    // add vendor events using a loose-typed bridge without `any`
    const docBridge = document as unknown as {
      addEventListener: (type: string, listener: EventListener) => void;
      removeEventListener: (type: string, listener: EventListener) => void;
    };
    docBridge.addEventListener('webkitfullscreenchange', onChange);
    docBridge.addEventListener('mozfullscreenchange', onChange);
    docBridge.addEventListener('MSFullscreenChange', onChange);

    return () => {
      document.removeEventListener('fullscreenchange', onChange);
      docBridge.removeEventListener('webkitfullscreenchange', onChange);
      docBridge.removeEventListener('mozfullscreenchange', onChange);
      docBridge.removeEventListener('MSFullscreenChange', onChange);
    };
  }, []);

  const handlePlayToggle = async () => {
    const el = videoRef.current;
    if (!el) return;
    try {
      if (isPlaying) { el.pause(); setIsPlaying(false); }
      else { await el.play(); setIsPlaying(true); }
    } catch {}
  };

  const handleMuteToggle = () => setMuted(m => !m);
  const handleVolumeChange = (_: Event, v: number | number[]) => {
    const val = Array.isArray(v) ? v[0] : v;
    setVolume(val / 100);
    if (muted && val > 0) setMuted(false);
  };

  const seekBy = (delta: number) => {
    const el = videoRef.current;
    if (!el) return;
    const next = Math.min(Math.max((el.currentTime ?? 0) + delta, 0), durTime || Infinity);
    el.currentTime = next;
  };

  const handleShare = async () => {
    try { await navigator.clipboard?.writeText(window.location.href); setToastOpen(true); } catch {}
    try { if (navigator.share) await navigator.share({ title: current.title, url: window.location.href }); } catch {}
  };

  const handleFullscreenToggle = async () => {
    const el = videoRef.current as WebKitHTMLVideoElement | null;
    if (!el) return;
    const d = document as DocumentWithFullscreen;

    try {
      if (!isFullscreen) {
        if (el.requestFullscreen) await el.requestFullscreen();
        else el.webkitEnterFullscreen?.(); // iOS Safari
      } else {
        if (document.exitFullscreen) await document.exitFullscreen();
        else if (d.webkitExitFullscreen) d.webkitExitFullscreen();
        else if (d.mozCancelFullScreen) d.mozCancelFullScreen();
        else if (d.msExitFullscreen) d.msExitFullscreen();
      }
    } catch {}
  };

  const routerInstance = router; // avoid lint complaining about dependency in callbacks if you use later

  return (
    <Layout>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 1 }}>
          <Link href="/hcp/home" style={{ textDecoration: 'none' }}>Home</Link>
          <Link href="/hcp/mythbusters" style={{ textDecoration: 'none' }}>mythbusters</Link>
        </Breadcrumbs>

        <Typography variant="h5" fontWeight={700} sx={{ mb: 2, color: '#000' }}>
          Innovative Approaches to Managing CKM Syndrome and HFmrEF/HFpEF
        </Typography>
        <Divider sx={{ my: 2 }} />
        <Box display="flex" mb={1}>
          <Image src="/icons/podcast_mic.svg" alt="podcast" width={15} height={15} />
          <Typography sx={{ color: appColor.primary, fontSize: 20, fontWeight: 'bold', ml: 1 }}>
            Podcast
          </Typography>
        </Box>

        <Grid2 container spacing={3}>
          <Grid2 size={{ xs: 12, md: 9 }}>
            <motion.div variants={heroFade} initial="hidden" animate="visible">
              <Paper variant="outlined" sx={{ borderRadius: 2, overflow: 'hidden', position: 'relative' }}>
                <Box
                  sx={{ position: 'relative', bgcolor: '#E7EEF7' }}
                  onMouseEnter={() => setHovering(true)}
                  onMouseLeave={() => setHovering(false)}
                >
                  <Box
                    component="video"
                    ref={attachVideoEl}
                    poster={current.poster}
                    controls={false}
                    playsInline
                    preload="metadata"
                    crossOrigin="anonymous"
                    sx={{ width: '100%', aspectRatio: '16 / 9', display: 'block', backgroundColor: '#E7EEF7', objectFit: 'cover' }}
                  />

                  {!isPlaying ? (
                    <IconButton
                      aria-label="Play"
                      onClick={handlePlayToggle}
                      sx={{
                        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                        width: 74, height: 74, borderRadius: '50%', bgcolor: appColor.secondery, color: '#fff',
                        boxShadow: '0 8px 30px rgba(2,22,58,0.25)', '&:hover': { bgcolor: appColor.secondery },
                      }}
                    >
                      <PlayArrowIcon sx={{ fontSize: 44 }} />
                    </IconButton>
                  ) : hovering ? (
                    <IconButton
                      aria-label="Pause"
                      onClick={handlePlayToggle}
                      sx={{
                        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                        width: 74, height: 74, borderRadius: '50%', bgcolor: appColor.secondery, color: '#fff',
                        boxShadow: '0 8px 30px rgba(2,22,58,0.25)', '&:hover': { bgcolor: appColor.secondery },
                      }}
                    >
                      <PauseIcon sx={{ fontSize: 44 }} />
                    </IconButton>
                  ) : null}
                </Box>

                {/* custom controls */}
                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 1.5, py: 1, bgcolor: appColor.primary, color: '#fff' }}>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Tooltip title={isPlaying ? 'Pause' : 'Play'}>
                      <IconButton size="small" sx={{ color: '#fff' }} onClick={handlePlayToggle}>
                        {isPlaying ? <PauseIcon /> : <PlayArrowIcon />}
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="Back 10s">
                      <IconButton size="small" sx={{ color: '#fff' }} onClick={() => seekBy(-10)}>
                        <Replay10Icon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Forward 10s">
                      <IconButton size="small" sx={{ color: '#fff' }} onClick={() => seekBy(10)}>
                        <Forward10Icon />
                      </IconButton>
                    </Tooltip>

                    <Stack direction="row" spacing={1} alignItems="center" sx={{ opacity: 0.95 }}>
                      <AccessTimeIcon fontSize="small" />
                      <Typography variant="caption">
                        {formatTime(curTime)} / {formatTime(durTime)}
                      </Typography>
                    </Stack>

                    <Stack direction="row" spacing={1} alignItems="center" sx={{ opacity: 0.95, minWidth: 140 }}>
                      <Tooltip title={muted || volume === 0 ? 'Unmute' : 'Mute'}>
                        <IconButton size="small" sx={{ color: '#fff' }} onClick={() => setMuted(m => !m)}>
                          {muted || volume === 0 ? <VolumeOffIcon /> : <VolumeUpIcon />}
                        </IconButton>
                      </Tooltip>
                      <Slider
                        size="small"
                        value={Math.round((muted ? 0 : volume) * 100)}
                        onChange={(_e, v) => {
                          const val = Array.isArray(v) ? v[0] : v;
                          setVolume((val as number) / 100);
                          if (muted && (val as number) > 0) setMuted(false);
                        }}
                        sx={{ width: 90, color: '#fff', '& .MuiSlider-thumb': { boxShadow: 'none' } }}
                      />
                    </Stack>
                  </Stack>

                  <Stack direction="row" spacing={1} alignItems="center">
                    <Tooltip title={isFullscreen ? 'Exit full screen' : 'Full screen'}>
                      <IconButton size="small" sx={{ color: '#fff' }} onClick={handleFullscreenToggle}>
                        {isFullscreen ? <FullscreenExitIcon /> : <FullscreenIcon />}
                      </IconButton>
                    </Tooltip>

                    <Stack direction="row" spacing={0.5} alignItems="center" sx={{ opacity: 0.9 }}>
                      <VisibilityIcon fontSize="small" />
                      <Typography variant="caption">{current.views ?? '—'}</Typography>
                    </Stack>

                    <Tooltip title="Share">
                      <IconButton size="small" sx={{ color: '#fff' }} onClick={handleShare}>
                        <IosShareIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </Stack>
              </Paper>

              <Typography variant="h5" fontWeight={700} sx={{ mt: 2, color: '#000' }}>
                {current.title}
              </Typography>

              <Divider sx={{ my: 2 }} />

              <Typography fontWeight={700} sx={{ mb: 1, color: '#000', fontSize: 15 }}>
                Overview
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8, fontSize: 13 }}>
                Listen to Dr. Riccardo Ilaria’s summary from the ESC Preventive Cardiology 2025 meeting, where he
                highlights new therapies reshaping the management of cardiometabolic (CKM) syndrome and heart failure
                with mildly reduced or preserved ejection fraction (HFmrEF/HFpEF).
              </Typography>
            </motion.div>
          </Grid2>

          {/* Up next */}
          <Grid2 size={{ xs: 12, md: 3 }}>
            <Typography fontWeight={700} sx={{ mb: 1, color: appColor.primary, fontSize: 15 }}>
              Up next:
            </Typography>

            <motion.div variants={listStagger} initial="hidden" animate="visible">
              <List disablePadding>
                {upNext.map((ep) => (
                  <motion.div key={ep.id} variants={itemIn}>
                    <Card
                      elevation={0}
                      sx={{ borderRadius: 2, border: '1px solid', borderColor: 'divider', overflow: 'hidden', bgcolor: '#fff', mb: 1 }}
                    >
                      <CardActionArea
                        component="div"
                        onClick={() => router.push(`/hcp/mythbusters/details/?id=${ep.id}`)}
                        sx={{ alignSelf: 'stretch' }}
                      >
                        <CardMedia
                          component="img"
                          image={ep.poster}
                          alt={ep.title}
                          sx={{ aspectRatio: '5 / 2', objectFit: 'cover', display: 'block' }}
                        />
                        <Box sx={{ p: 1.25 }}>
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: 700, color: '#000', lineHeight: 1.35,
                              display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: 2, overflow: 'hidden',
                            }}
                          >
                            {ep.title}
                          </Typography>
                        </Box>
                      </CardActionArea>
                    </Card>
                  </motion.div>
                ))}
              </List>
            </motion.div>
          </Grid2>
        </Grid2>

        <Snackbar
          open={toastOpen}
          autoHideDuration={1800}
          onClose={() => setToastOpen(false)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert onClose={() => setToastOpen(false)} severity="success" variant="filled" sx={{ bgcolor: appColor.secondery }}>
            Link copied to clipboard
          </Alert>
        </Snackbar>
      </Container>
    </Layout>
  );
}
