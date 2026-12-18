import FeaturesPage from "@/components/Features";
import FindDreamJob from "@/components/FindDreamJob";
import LandingPageJobsPage from "@/components/LandingPageJobs";
import NextRole from "@/components/NextRole";
import Plans from "@/components/PlansPreview";
import StatsSection from "@/components/StatsSection";
import Image from "next/image";

export default function Home() {
  return (
    <div className=" bg-zinc-50 font-sans dark:bg-black">
  
        <FindDreamJob></FindDreamJob>
        <StatsSection />
        <LandingPageJobsPage></LandingPageJobsPage>
        <FeaturesPage></FeaturesPage>
        <Plans></Plans>
        <NextRole></NextRole>
    </div>
  );
}
