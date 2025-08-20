'use client';


import { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import Layout from "@/components/Layout";
import { Box } from "@mui/material";
import ReelsRow, { ReelItem } from "@/components/Home/Reels";
import HeroIntro from "@/components/Home/HeroIntro";
import MythBusters, { MythItem } from "@/components/Home/MythBusters";
import SkillStationSection from "@/components/Home/SkillStation";
import GEARadarSection from "@/components/Home/GEARadar";
import InsightBitesSection from "@/components/Home/InsightBites";
import PartnersMarquee from "@/components/PartnersMarquee";



export default function HomePage() {

  const [token, setToken] = useState<string | null>(null);
  const router = useRouter();
  const reels: ReelItem[] = [
    { id: 1, title: 'Robotic surgery tips', thumbnail: '/images/Trash/reel.png', href: '/reels/1' },
    { id: 2, title: 'MRI 101', thumbnail: '/images/Trash/reel.png' },
    { id: 3, title: 'Clinic Q&A', thumbnail: '/images/Trash/reel.png' },
    { id: 4, title: 'OR prep routine', thumbnail: '/images/Trash/reel.png' },
    { id: 5, title: 'Night shift notes', thumbnail: '/images/Trash/reel.png' },
    { id: 6, title: 'Resident vlog', thumbnail: '/images/Trash/reel.png' },
    { id: 7, title: 'Spine case study', thumbnail: '/images/Trash/reel.png' },
    { id: 8, title: 'ICU update', thumbnail: '/images/Trash/reel.png' },
    { id: 9, title: 'ICU update2', thumbnail: '/images/Trash/reel.png' },
    { id: 10, title: 'ICU update3', thumbnail: '/images/Trash/reel.png' },
    { id: 11, title: 'ICU update4', thumbnail: '/images/Trash/reel.png' },
    { id: 12, title: 'ICU update5', thumbnail: '/images/Trash/reel.png' },
  ];

  const V =
    'https://res.cloudinary.com/diabafricapro/video/upload/v1755000214/MedInteract/zbysxkyi4nnbs5umtel7.mp4';

  const items: MythItem[] = [
    {
      id: 1,
      title: 'Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD',
      videoSrc: V,           // ✅ your video
      href: '/mythbusters/1'
    },
    {
      id: 2,
      title: 'Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD',
      videoSrc: V,           // ✅ same video again
      href: '/mythbusters/2'
    },
  ];

  const radarItems = [
    {
      id: 1,
      title: 'Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD',
      thumbnail: '/images/home/new/gearadarbanner.png',
      href: '#',
    },
    {
      id: 2,
      title: 'Another highlight title here',
      thumbnail: '/images/home/new/gearadarbanner.png',
      href: '#',
    },
  ];

  const itemsInsight = [
    {
      id: 1,
      title:
        'Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD',
      blurb:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.',
      href: '#',
    },
    {
      id: 2,
      title:
        'Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD',
      blurb:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.',
      href: '#',
    },
  ];

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    console.log("Header token:", savedToken);
    setToken(savedToken);
    if (savedToken) {
      // router.push(`/details/${index}`);

    } else {
      router.push('/hcp/login');
    }
  }, []);



  return (
    <Layout >

      <Box>
        <ReelsRow title="Reels" items={reels} viewAllHref="/reels" />
        <Box sx={{ mt: 1, borderRadius: 3, bgcolor: "#fff" }}>
          <HeroIntro
          />
          <MythBusters
            items={items}
      

          />
          <SkillStationSection />
          <GEARadarSection items={radarItems} viewAllHref="/radar"/>
          <InsightBitesSection />
          <PartnersMarquee />
        </Box>
      </Box>

    </Layout>
  );
}
