import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { ContactFormData } from "./validations";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = (): boolean => {
  return (
    typeof supabaseUrl === "string" &&
    supabaseUrl.trim().length > 0 &&
    supabaseUrl.startsWith("http") &&
    typeof supabaseAnonKey === "string" &&
    supabaseAnonKey.trim().length > 0 &&
    !supabaseAnonKey.includes("your-anon-key")
  );
};

let clientInstance: SupabaseClient | null = null;

export const getSupabaseClient = (): SupabaseClient | null => {
  if (!isSupabaseConfigured()) {
    return null;
  }
  if (!clientInstance && supabaseUrl && supabaseAnonKey) {
    clientInstance = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false,
      },
    });
  }
  return clientInstance;
};

export interface ContactSubmissionResult {
  success: boolean;
  message: string;
  error?: string;
  isConfigurationMissing?: boolean;
}

/**
 * Submits contact enquiry to Supabase table `contact_submissions`.
 * Guarantees that unconfigured environments receive an informative setup notice
 * rather than falsely reporting success.
 */
export async function submitContactSubmission(
  data: ContactFormData
): Promise<ContactSubmissionResult> {
  // Silent rejection of bot submissions via honeypot
  if (data.honeypot && data.honeypot.trim().length > 0) {
    return {
      success: true,
      message: "Thank you for contacting InfoVibex Trader. Your enquiry has been received successfully.",
    };
  }

  if (!isSupabaseConfigured()) {
    return {
      success: false,
      isConfigurationMissing: true,
      message:
        "Supabase is not configured yet. Please add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to your .env.local file to activate live submissions.",
      error: "SUPABASE_CREDENTIALS_MISSING",
    };
  }

  const client = getSupabaseClient();
  if (!client) {
    return {
      success: false,
      isConfigurationMissing: true,
      message: "Unable to initialize Supabase client. Please check your environment variables.",
      error: "CLIENT_INIT_FAILED",
    };
  }

  try {
    const { error } = await client.from("contact_submissions").insert([
      {
        full_name: data.fullName.trim(),
        email: data.email.trim().toLowerCase(),
        phone: data.phone?.trim() || null,
        subject: data.subject,
        message: data.message.trim(),
      },
    ]);

    if (error) {
      console.error("[Supabase Contact Submission Error]:", error);
      return {
        success: false,
        message:
          "We encountered an issue submitting your enquiry. Please check your network or try again.",
        error: error.message,
      };
    }

    return {
      success: true,
      message:
        "Thank you for contacting InfoVibex Trader. Your enquiry has been received successfully.",
    };
  } catch (err: unknown) {
    console.error("[Unexpected Contact Submission Error]:", err);
    return {
      success: false,
      message:
        "An unexpected error occurred while transmitting your request. Please try again later.",
      error: err instanceof Error ? err.message : "UNKNOWN_ERROR",
    };
  }
}
