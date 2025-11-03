import Head from "next/head";
import RootLayout from "@/components/common/layout/RootLayout";
import DesignStudioHero from "@/components/hero/DesignStudioHero";
import ModernAgencyBrand from "@/components/brand/ModernAgencyBrand";
import DigitalMarketingAbout from "@/components/about/DigitalMarketingAbout";
// import DigitalMarketingProtfolio from "@/components/portfolio/DigitalMarketingProtfolio";
import AboutTestimonial from "@/components/testimonial/AboutTestimonial";
import DigitalMarketingWorkflow from "@/components/workflow/DigitalMarketingWorkflow";
// import DigitalMarketingPrice from "@/components/price/DigitalMarketingPrice";
import DesignStudioBlog from "@/components/blog/DesignStudioBlog";
import DesignStudioProtfolio from "@/components/portfolio/DesignStudioProtfolio";
import ServiceElementV2 from "@/components/service/ServiceElementV2";
import DesignStudioFeature from "@/components/feature/DesignStudioFeature";

export default function DigitalMarketing() {
  return (
    <div>
      <Head>
        <title>Digital Marketing</title>
        <meta name="description" content="Digital Marketing Description" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main>
        <RootLayout header="header4" footer="footer5">
          <DesignStudioHero /> 
         
          <DesignStudioFeature />
          
          <AboutTestimonial /> 
          <DesignStudioProtfolio />
          {/* <DigitalAgencyTestimonial />  */}
          <ModernAgencyBrand />
          <ServiceElementV2 />
          <DigitalMarketingWorkflow />
          {/* <DigitalMarketingPrice /> */}
          <DesignStudioBlog />
        </RootLayout>
      </main>
    </div>
  );
}
