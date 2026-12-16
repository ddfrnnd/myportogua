import { preload } from "react-dom";
import AdminLogin from "@/components/admin/AdminLogin";
import AdminShell from "@/components/admin/AdminShell";
import {
  isAdminAuthenticated,
  isAdminPasswordConfigured,
} from "@/lib/admin-auth";
import { listContactMessages } from "@/lib/contact-messages";
import { getOptimizedPortraitUrl } from "@/lib/image-utils";
import { getConfiguredEmailProvider } from "@/lib/mailer";
import {
  getPortfolioContentWithMeta,
  isSupabaseAdminConfigured,
  isSupabasePublicConfigured,
} from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [authenticated, fetched] = await Promise.all([
    isAdminAuthenticated(),
    getPortfolioContentWithMeta(),
  ]);

  if (!authenticated) {
    const backdropUrl = getOptimizedPortraitUrl(fetched.content.profile.portrait);
    if (backdropUrl) {
      preload(backdropUrl, { as: "image", fetchPriority: "high" });
    }
    return (
      <AdminLogin
        portrait={fetched.content.profile.portrait}
        ownerName={fetched.content.profile.name}
        passwordConfigured={isAdminPasswordConfigured()}
      />
    );
  }

  const inbox = await listContactMessages();

  return (
    <AdminShell
      initialContent={fetched.content}
      initialSource={fetched.source}
      initialUpdatedAt={fetched.updatedAt}
      initialMessages={inbox.messages}
      initialMessagesTableReady={inbox.tableReady}
      initialMessagesError={inbox.error}
      initialEmailProvider={getConfiguredEmailProvider()}
      supabasePublicConfigured={isSupabasePublicConfigured()}
      supabaseAdminConfigured={isSupabaseAdminConfigured()}
      supabaseError={fetched.error}
    />
  );
}
