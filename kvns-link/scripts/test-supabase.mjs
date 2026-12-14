
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;

if (!url || !key) {
  console.error("Missing environment variables.");
  process.exit(1);
}

const supabase = createClient(url, key, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false,
  },
});

const { error } = await supabase
  .from("links")
  .select("id")
  .limit(1);

if (error) {
  console.error("Connection failed:", error.message);
  process.exit(1);
}

console.log("VLINK database connected successfully.");
