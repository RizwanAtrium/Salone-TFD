import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingWizard } from "@/components/BookingWizard/BookingWizard";
import { SiteSkeleton } from "@/components/SiteSkeleton";

export const metadata: Metadata = {
  title: "Book Online",
  description: "Book your Lumière salon service online with service, stylist, date and deposit selection."
};

export default function BookingPage() {
  return (
    <Suspense fallback={<SiteSkeleton />}>
      <BookingWizard />
    </Suspense>
  );
}
