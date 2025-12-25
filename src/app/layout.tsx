import { Footer, Layout, Navbar } from "nextra-theme-docs";
import { getPageMap } from "nextra/page-map";
import "./global.css";
import Image from "next/image";
import React from "react";

const navbar = (
  <Navbar
    logo={<Image src="/logo.png" alt="Omnivas" width={150} height={100} />}
    // ... Your additional navbar options
  />
);

const footer = (
  <Footer className="abso w-full">{new Date().getFullYear()} ©Omnivas.</Footer>
);

const layout = async ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <body>
        <Layout
          navbar={navbar}
          footer={footer}
          pageMap={await getPageMap()}
          sidebar={{ autoCollapse: true }}
          docsRepositoryBase="https://github.com/shuding/nextra/tree/main/docs"
        >
          <div className="h-screen w-full">{children}</div>
        </Layout>
      </body>
    </html>
  );
};

export default layout;
