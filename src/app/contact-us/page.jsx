import Banner from "@/components/AboutComponents/Banner";
import ContactForm from "@/components/ContactUsComponents/ContactForm";
import bannerimage from '@/assets/images/about-page/banner/aboutUsBanner.png';
import AboutCTA from "@/components/AboutComponents/AboutCTA";

export const metadata = {
    title: "Contact Business Anatomy | Start Your Growth Journey",
    description: "Contact Business Anatomy to discuss digital marketing, branding, AI automation and web development solutions for your business.",
};

export default function ContactUsPage() {
    return (
        <>
            <Banner
                topHeading={<> Contact <br /> Us. </>}
                background={bannerimage}
            />
            <ContactForm />
            <AboutCTA />
        </>
    );
}
