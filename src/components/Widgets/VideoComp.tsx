import { useRef, useState } from "react";
import { Box, IconButton } from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import { appColor } from "@/constant/colors";
// import { appColor } from "@/constant/colors";

 export default function VideoWithOverlay({
  src,
  poster,
  // height = 350,
}: {
  src: string;
  poster?: string;
  height?: number;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);

  const handleStart = () => {
    if (!videoRef.current) return;
    // Show controls, then play
    setHasStarted(true);
    // Playing after state update is fine; this call happens in the same click gesture
    videoRef.current.controls = true;
    void videoRef.current.play();
  };

  return (
    <Box sx={{ position: "relative", width: "100%" }}>
      <Box
        component="video"
        ref={videoRef}
        poster={poster}
        // hide controls until the user starts
        controls={hasStarted}
        // mobile-friendly
        playsInline
        preload="metadata"
        // if the user taps native play (e.g., on some devices), mark started
        onPlay={() => {
          if (!hasStarted) {
            setHasStarted(true);
            if (videoRef.current) videoRef.current.controls = true;
          }
        }}
        sx={{
          width: "100%",
          maxWidth: "100%",
          height:"auto",
          borderRadius: 2,
          outline: "none",
          display: "block",
          backgroundColor: "#000",
          objectFit: "cover",
        }}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </Box>

      {!hasStarted && (
        <IconButton
          aria-label="Play video"
          onClick={handleStart}
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 72,
            height: 72,
            borderRadius: "50%",
            bgcolor: appColor.primary, // your brand color
            color: "#fff",
            boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
            "&:hover": { bgcolor: appColor.primary },
          }}
        >
          <PlayArrowIcon sx={{ fontSize: 40 }} />
        </IconButton>
      )}
    </Box>
  );

}
