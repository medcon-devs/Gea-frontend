import "@/styles/globals.css";
import { Box } from "@mui/material";
import type { AppProps } from "next/app";
import { Toaster } from 'react-hot-toast';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
    <Box>
      
    
  <Component {...pageProps} />
<Toaster position="top-right" reverseOrder={false} />
</Box>
</>
);
}
