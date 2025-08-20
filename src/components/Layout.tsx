import Header from "@/components/Header";
import TopBar from "./Topbar";
import FootBar from "./Footbar";
import Footer from "./Footer";
import { ReactNode } from "react";
import { Box, Grid } from "@mui/material";
import MyDrawer from "./Drawer";
import { useRouter } from "next/router";
interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const router = useRouter();
  return (
    <Box maxWidth={"xl"} marginX={"auto"}>


      <TopBar />
      <Header />
      <Grid container sx={{ padding: {md:"0px 30px",xs:"0px 5px" }}}>

        <Grid
          width={240}
          display={{ md: "block", sm: "none", xs: "none" }}
          // size={{ md: 2, xs: 0 }}
          pt={{ md: 1, xs: 0 }}
        >
          <MyDrawer
            onNavigate={(href) => router.push(href)}
            sx={{ height: 'auto', m: 0 }}
          />
        </Grid>
        <Grid
          flex={1}
          // sx={{backgroundColor:"red"}}
          // size={{ md: 9, xs: 12 }} 
          pl={{ md: 1, xs: 0 }} pt={{ md: 1, xs: 0 }}
        >
          <main className="flex-1" style={{backgroundColor:"#fff",borderRadius:15}}>{children}</main>
        </Grid>



      </Grid>

      <Footer />
      <FootBar />
    </Box>
  );
}