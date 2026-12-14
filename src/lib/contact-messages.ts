import { getSupabaseAdminClient } from "@/lib/supabase";
import type { ContactMessage, EmailDeliveryStatus } from "@/types/os";

export const CONTACT_MESSAGES_TABLE = "contact_messages";

export interface ContactMessagesListResult {
  messages: ContactMessage[];
  unreadCount: number;
  tableReady: boolean;
  error?: string;
}

export function isMissingContactTableError(
  error: { code?: string; message?: string } | null | undefined
): boolean {
  if (!error) return false;
  const code = error.code ?? "";
  const msg = (error.message ?? "").toLowerCase();
  return (
    code === "42P01" ||
    code === "PGRST205" ||
    (msg.includes("contact_messages") &&
      (msg.includes("does not exist") || msg.includes("schema cache")))
  );
}

export async function createContactMessage(input: {
  name: string;
  email: string;
  scope: string;
  message: string;
}): Promise<ContactMessage> {
  const client = getSupabaseAdminClient();
  if (!client) {
    throw new Error(
      "Supabase belum dikonfigurasi. Isi NEXT_PUBLIC_SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY."
    );
  }

  const { data, error } = await client
    .from(CONTACT_MESSAGES_TABLE)
    .insert({
      name: input.name,
      email: input.email,
      scope: input.scope,
      message: input.message,
      is_read: false,
      email_status: "skipped",
    })
    .select(
      "id, name, email, scope, message, is_read, email_status, email_error, created_at"
    )
    .single();

  if (error) {
    if (isMissingContactTableError(error)) {
      throw new Error(
        "Tabel contact_messages belum dibuat di Supabase. Jalankan SQL terbaru di supabase/schema.sql pada SQL Editor."
      );
    }
    throw new Error(error.message);
  }

  return data as ContactMessage;
}

export async function updateContactMessageEmailStatus(
  id: number,
  emailStatus: EmailDeliveryStatus,
  emailError?: string | null
): Promise<void> {
  const client = getSupabaseAdminClient();
  if (!client) return;

  await client
    .from(CONTACT_MESSAGES_TABLE)
    .update({
      email_status: emailStatus,
      email_error: emailError ?? null,
    })
    .eq("id", id);
}

export async function listContactMessages(
  limit = 200
): Promise<ContactMessagesListResult> {
  const client = getSupabaseAdminClient();
  if (!client) {
    return {
      messages: [],
      unreadCount: 0,
      tableReady: false,
      error: "Supabase admin client belum dikonfigurasi.",
    };
  }

  try {
    const { data, error } = await client
      .from(CONTACT_MESSAGES_TABLE)
      .select(
        "id, name, email, scope, message, is_read, email_status, email_error, created_at"
      )
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error) {
      if (isMissingContactTableError(error)) {
        return {
          messages: [],
          unreadCount: 0,
          tableReady: false,
          error:
            "Tabel public.contact_messages belum dibuat di Supabase. Jalankan SQL terbaru di tab Setup & Backup.",
        };
      }
      return {
        messages: [],
        unreadCount: 0,
        tableReady: true,
        error: error.message,
      };
    }

    const messages = (data ?? []) as ContactMessage[];
    const unreadCount = messages.filter((m) => !m.is_read).length;

    return {
      messages,
      unreadCount,
      tableReady: true,
    };
  } catch (err) {
    return {
      messages: [],
      unreadCount: 0,
      tableReady: false,
      error:
        err instanceof Error ? err.message : "Gagal memuat pesan dari Supabase.",
    };
  }
}

export async function setContactMessageRead(
  id: number,
  isRead: boolean
): Promise<ContactMessage> {
  const client = getSupabaseAdminClient();
  if (!client) {
    throw new Error("Supabase admin client belum dikonfigurasi.");
  }

  const { data, error } = await client
    .from(CONTACT_MESSAGES_TABLE)
    .update({ is_read: isRead })
    .eq("id", id)
    .select(
      "id, name, email, scope, message, is_read, email_status, email_error, created_at"
    )
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as ContactMessage;
}

export async function markAllContactMessagesRead(): Promise<void> {
  const client = getSupabaseAdminClient();
  if (!client) {
    throw new Error("Supabase admin client belum dikonfigurasi.");
  }

  const { error } = await client
    .from(CONTACT_MESSAGES_TABLE)
    .update({ is_read: true })
    .eq("is_read", false);

  if (error) {
    throw new Error(error.message);
  }
}

export async function deleteContactMessage(id: number): Promise<void> {
  const client = getSupabaseAdminClient();
  if (!client) {
    throw new Error("Supabase admin client belum dikonfigurasi.");
  }

  const { error } = await client
    .from(CONTACT_MESSAGES_TABLE)
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}
