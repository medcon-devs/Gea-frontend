// app/components/InsightBitesSection.tsx
'use client';

import * as React from "react";
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import useMediaQuery from "@mui/material/useMediaQuery";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { appColor } from "@/constant/colors";

// --- Types
interface InsightItem {
  id: string | number;
  title: string;
  blurb?: string;
  href?: string;
}

// --- Demo data (replace with real data)
const ITEMS: InsightItem[] = [
  {
    id: "1",
    title:
      "Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD",
    blurb:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.",
  },
  {
    id: "2",
    title:
      "Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD",
    blurb:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.",
  },
];

// --- Animation helpers (same as your SkillStation)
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
function InsightCard({ item }: { item: InsightItem }) {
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
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        <CardActionArea
          href={item.href}
          component={item.href ? "a" : "div"}
          sx={{ display: "flex", flexDirection: "column", height: "100%" }}
        >
          <CardContent
            sx={{
              p: 1.5,
              display: "flex",
              flexDirection: "column",
              gap: 1,
              flexGrow: 1,
            }}
          >
            <Typography
              
              sx={{  fontSize:20,fontWeight: 800, lineHeight: 1.35, color: appColor.primary }}
            >
              {item.title}
            </Typography>

            <Typography sx={{fontSize:12,my:1}} color="text.secondary">
              {item.blurb}
            </Typography>

            {/* stick to bottom */}
            <Button
              size="small"
              variant="outlined"
              sx={{
                mt: "auto",
                borderRadius: 20,
                textTransform: "none",
                px: 3,
                fontSize: 13,
                bgcolor: "#E0E6ED",
                border: "none",
                color: appColor.primary,
                width: 1,
              }}
            >
              Read Full Highlight
            </Button>
          </CardContent>
        </CardActionArea>
      </Card>
    </motion.div>
  );
}

// --- Right promo panel
function PromoPanel() {
    const isMd1150 = useMediaQuery("(min-width:1150px)");
  return (
    <motion.div variants={fadeUp}>
      <Stack
        justifyContent="flex-start"
        alignItems="flex-start"
        spacing={2}
        sx={{ height: 1, p: { xs: 2, md: 3 } }}
      >
        <Box
          display={"flex"}
          alignItems={"flex-start"}
        //   justifyContent={"center"}
          width={1}
          gap={2}
        //   bgcolor={"red"}
        >
          <Box>
            <Typography
              sx={{ fontWeight: 800, fontSize: 30, color: appColor.primary }}
            >
              Insight Bites
            </Typography>
            <Typography
              sx={{ mt: 0.5, fontSize: 14, color: appColor.primary }}
            >
              What’s Hot?
            </Typography>
            <Button
              size="small"
              variant="contained"
              sx={{
                borderRadius: 20,
                textTransform: "none",
                px: 3,
                fontSize: 15,
                bgcolor: appColor.secondery,
              }}
              href="/insights"
            >
              View All
            </Button>
          </Box>

          {/* Right illustration */}
         
        </Box>
        <Box
            component="img"
            alt="Insight Bites Illustration"
            src="/images/home/new/insight-bites.png"
            sx={{
              mt: { xs: 2, md: 0 },
              width: { xs: 220, md: "100%" },
              maxWidth: 220,
              alignSelf: { xs: "center", md: !isMd1150 ?"center":"flex-end" },
              borderRadius: 2,
            }}
          />
      </Stack>
    </motion.div>
  );
}

// --- Main section (same grid split & behavior as your SkillStation)
export default function InsightBitesSection() {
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
      sx={{
        bgcolor: "#E0E6ED",
        borderRadius: 3,
        p: { xs: 1.5, md: 2 },
        m: { xs: 1, md: 2 },
        borderColor: "divider",
      }}
    >
      <Grid
        container
        spacing={2}
        alignItems="stretch"
        flexDirection={isMd1150 ? "row" : "column-reverse"}
      >
        {/* LEFT: cards (lg 7 / md 7 when >=1150, else full) */}
        <Grid size={{ lg: 8, sm: 12, md: isMd1150 ? 8 : 12, xs: 12 }}>
          <Grid container spacing={1} component={motion.div} variants={stagger}>
            {ITEMS.map((it) => (
              <Grid
                key={it.id}
                size={{ md: 6, sm: 6 }}
                component={motion.div}
                variants={fadeUp}
              >
                <InsightCard item={it} />
              </Grid>
            ))}
          </Grid>
        </Grid>

        {/* RIGHT: promo (lg 5 / md 5 when >=1150, else full) */}
        <Grid
          size={{ lg: 4, md: isMd1150 ? 4 : 12, sm: 12, xs: 12 }}
          component={motion.div}
          variants={fadeUp}
        >
          <Box sx={{ height: "100%", borderRadius: 3, borderColor: "divider" }}>
            <PromoPanel />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
