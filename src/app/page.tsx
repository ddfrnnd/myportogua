import DesktopOS from "@/components/os/DesktopOS";
import { PortfolioProvider } from "@/context/PortfolioContext";
import { getPortfolioContent } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function Home() {
  const content = await getPortfolioContent();

  return (
    <PortfolioProvider initialData={content}>
      <DesktopOS />
    </PortfolioProvider>
  );
}
