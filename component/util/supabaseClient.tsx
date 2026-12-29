import { createClient } from '@supabase/supabase-js';

// ============================================================================
// SUPABASE SERVICES INITIALIZATION NODES (CLOUD DATA LIFECYCLE ROUTER)
// SECURITY WARNING: In formal builds, move these tokens into a hidden .env file
// ============================================================================

const SUPABASE_URL = 'https://wabxoeselprtdgqukofq.supabase.co'; 
const SUPABASE_ANON_KEY = "";

// Instantiate the single-instance cloud database client bridge module
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
