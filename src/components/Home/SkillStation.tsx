import * as React from "react";
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Chip,
  Grid,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import useMediaQuery from "@mui/material/useMediaQuery";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { appColor } from "@/constant/colors";
import { useRouter } from "next/navigation";

// --- Types
interface Course {
  id: string;
  title: string;
  subtitle?: string;
  image: string;
  badge?: string; // e.g., "CPD Accredited Course"
}

// --- Demo data (replace with real data)
const COURSES: Course[] = [
  {
    id: "1",
    title:
      "Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD",
    subtitle: "CPD Accredited Course",
    image: "/images/home/new/skillstationbanner.png",
    badge: "CPD Accredited Course",
  },
  {
    id: "2",
    title:
      "Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD",
    subtitle: "CPD Accredited Course",
    image: "/images/home/new/skillstationbanner.png",
    badge: "CPD Accredited Course",
  },
];

// --- Animation helpers
const EASE = [0.22, 1, 0.36, 1] as const;
const fadeUp = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: EASE },
  },
};
const stagger = { show: { transition: { staggerChildren: 0.12 } } };

// --- Card component
function CourseCard({ course }: { course: Course }) {
    const router = useRouter();
  const theme = useTheme();
  const isMd1150 = useMediaQuery("(min-width:1150px)");
  return (
    <motion.div variants={fadeUp}>
      <Card
        elevation={0}
        sx={{
          borderRadius: 2,
          overflow: "hidden",
          bgcolor: "#fff",
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        <CardActionArea onClick={() => {
          router.push(`/hcp/skillstation/details/?id=${course.id}`);
        }}>
          <CardMedia
            component="img"
            image={course.image}
            alt={course.title}
            sx={{ height: 140, objectFit: "cover", p: "8px 8px 0 8px" }}
          />
        </CardActionArea>

        <CardContent sx={{ p: 1.5 }}>
          <Stack spacing={1}>
            <Box display={"flex"}>
              <Image src="/icons/verifed.svg" alt="verified" width={15} height={15} />
              <Typography
                variant="body2"
                sx={{ color: appColor.secondery, fontStyle: "italic", ml: 0.5 }}
              >
                {course.badge}
              </Typography>
            </Box>

            <Typography variant="body2" sx={{ fontWeight: 600, lineHeight: 1.3 }}>
              {course.title}
            </Typography>

            <Stack direction="row" spacing={1} sx={{ pt: 1 }}>
              <Button
                size="small"
                variant="contained"
                onClick={() => {
                  router.push(`/hcp/skillstation/details/?id=${course.id}`);
                }}
                sx={{ borderRadius: 1.5, bgcolor: appColor.secondery, flex: 1, textTransform: "none" }}
              >
                Enroll Now
              </Button>
              <Button
                size="small"
                variant="outlined"
                onClick={() => {
                  router.push(`/hcp/skillstation/details/?id=${course.id}`);
                }}
                sx={{ flex: 1, borderRadius: 1.5, bgcolor: "#C4C4C4", color: appColor.secondery, textTransform: "none", border: "none" }}
              >
                View Full Details
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// --- Right promo panel
function PromoPanel() {
  const router = useRouter();
  return (
    <motion.div variants={fadeUp}>
      <Stack justifyContent="flex-start" alignItems="flex-start" spacing={2} sx={{ height: 1, p: { xs: 2, md: 3 } }}>
        <Box display={"flex"} alignContent={"start"} alignItems={"flex-start"} justifyContent={"center"} width={1}>
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: 30, color: appColor.primary }}>
              SkillStation
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 0.5, fontSize: 14, color: appColor.primary }}>
              Accredited courses update
            </Typography>
            <Button 
            onClick={()=>{
              router.push(`/hcp/skillstation`);
            }}
            size="small" variant="contained" sx={{ borderRadius: 20, textTransform: "none", px: 3, fontSize: 15, bgcolor: appColor.secondery }}>
              View All
            </Button>
          </Box>

          {/* Illustration placeholder */}
          <Box
            component="img"
            alt="illustration"
            src="/images/home/new/skillstation.png"
            sx={{ mt: { xs: 2, md: 0 }, width: { xs: 100, md: "50%" }, maxWidth: 150, alignSelf: { xs: "center", md: "flex-end" }, borderRadius: 2 }}
          />
        </Box>
      </Stack>
    </motion.div>
  );
}

// --- Main section
export default function SkillStationSection() {
  const isMd1150 = useMediaQuery("(min-width:1150px)");
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const inView = useInView(rootRef, { once: true, margin: "-80px" });

  return (
    <Box
      ref={rootRef}
      component={motion.div}
      variants={stagger}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      sx={{ bgcolor: "#E0E6ED", borderRadius: 3, p: { xs: 1.5, md: 2 }, m: { xs: 1, md: 2 }, borderColor: "divider" }}
    >
      <Grid container spacing={2} alignItems="stretch" flexDirection={isMd1150 ? "row" : "column-reverse"}>
        {/* Left: cards */}
        <Grid size={{ lg: 7, sm: 12, md: isMd1150 ? 7 : 12, xs: 12 }}>
          <Grid container spacing={1} component={motion.div} variants={stagger}>
            {COURSES.map((c) => (
              <Grid key={c.id} size={{ md: 6, sm: 6 }} component={motion.div} variants={fadeUp}>
                <CourseCard course={c} />
              </Grid>
            ))}
          </Grid>
        </Grid>

        {/* Right: promo */}
        <Grid size={{ lg: 5, md: isMd1150 ? 5 : 12, sm: 12, xs: 12 }} component={motion.div} variants={fadeUp}>
          <Box sx={{ height: "100%", borderRadius: 3, borderColor: "divider" }}>
            <PromoPanel />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
