import { Hero } from "@/components/home/Hero";
import { RecentScans } from "@/components/home/RecentScans";
import { HowItWorks } from "@/components/home/HowItWorks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <RecentScans />
      <HowItWorks />
    </>
  );
}
