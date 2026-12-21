import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SiteParticles from "@/components/SiteParticles";
import GuestbookContent from "@/components/GuestbookContent";

export const metadata: Metadata = {
  title: "Guestbook",
  description: "Leave a message on Parth Patil's guestbook.",
};

export default function GuestbookPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-black text-white">
      <SiteHeader />
      <SiteParticles />
      <GuestbookContent />
      <div className="relative z-10">
        <SiteFooter />
      </div>
    </div>
  );
}
