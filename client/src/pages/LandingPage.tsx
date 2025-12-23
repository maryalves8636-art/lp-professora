import { Hero } from "@/components/landing/Hero";
import { PainPoints } from "@/components/landing/PainPoints";
import { TargetAudience } from "@/components/landing/TargetAudience";
import { TeacherMessage } from "@/components/landing/TeacherMessage";
import { UsageGuide } from "@/components/landing/UsageGuide";
import { Modules } from "@/components/landing/Modules";
import { Tools } from "@/components/landing/Tools";
import { SocialProof } from "@/components/landing/SocialProof";
import { Author } from "@/components/landing/Author";
import { Footer } from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-brand-offwhite font-sans text-foreground overflow-x-hidden selection:bg-brand-yellow selection:text-brand-purple">
      <Hero />
      <PainPoints />
      <TargetAudience />
      <TeacherMessage />
      <UsageGuide />
      <Modules />
      <Tools />
      <SocialProof />
      <Author />
      <Footer />
    </div>
  );
}
