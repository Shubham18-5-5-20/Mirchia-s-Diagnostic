import Hero from "@/components/home/Hero";
import DataStory from "@/components/home/DataStory";
import HSGExperience from "@/components/home/HSGExperience";
import Services from "@/components/home/Services";
import ReviewWall from "@/components/home/ReviewWall";
import ContactMap from "@/components/home/ContactMap";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero />
      <DataStory />
      <HSGExperience />
      <Services />
      <ReviewWall />
      <ContactMap />
    </main>
  );
}
