import Banner from "@/components/AboutComponents/Banner";
import Projects from "@/components/caseStudies/Projects";
import CSFaq from "@/components/caseStudies/CSFaq";
import bannerimage from '@/assets/images/about-page/banner/aboutUsBanner.png';

export const metadata = {
  title: "Digital Marketing & Web Design Case Studies | Business Anatomy",
  description: "Explore Business Anatomy case studies showcasing website development, SEO, branding and digital marketing projects that help businesses grow.",
};

export default function CaseStudiesPage() {
    return (
        <>
            <Banner 
                topHeading={<> Our <br /> Work. </>}       
                background={bannerimage} 
            />
            <Projects />
            <CSFaq />
        </>
    );
}
