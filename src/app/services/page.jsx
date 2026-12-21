import Banner from "@/components/AboutComponents/Banner";
import AboutCTA from "@/components/AboutComponents/AboutCTA";
import AllServices from "@/components/ServiceComponents/AllServices";
import bannerimage from '@/assets/images/servicesImages/servicesBanner.png';
import OurServices from "@/components/HomeComponents/OurServices";

export const metadata = {
  title: "Digital Marketing, Branding & Web Development Services",
  description: "Explore Business Anatomy services, including SEO, digital marketing, branding, AI automation, web development and business growth solutions.",
};

export default function ServicesPage() {
    return (
        <>
            <Banner 
                topHeading={<> Our  <br className="desktop-br" />  Services. </>}       
                background={bannerimage} 
            />
            {/* <AllServices /> */}
            <OurServices />
            <AboutCTA />
        </>
    );
}
