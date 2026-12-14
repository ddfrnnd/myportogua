import DesktopOS from "@/components/os/DesktopOS";
import { PortfolioProvider } from "@/context/PortfolioContext";
import { getPortfolioContent } from "@/lib/supabase";

// Cached via ISR for instant Edge TTFB, and invalidated immediately by revalidatePath("/") on /admin save
export const revalidate = 3600;

export default async function Home() {
  const content = await getPortfolioContent();

  return (
    <PortfolioProvider initialData={content}>
      <DesktopOS />
    </PortfolioProvider>
  );
}
