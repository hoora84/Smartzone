import type { User } from "@supabase/supabase-js";
import { supabase } from "./supabase";

export type Role = "buyer" | "seller";

// All roles an account has (also works for old accounts)
export const getRoles = (user: User | null | undefined): Role[] => {
  const meta = user?.user_metadata ?? {};

  if (Array.isArray(meta.account_types)) return meta.account_types as Role[];
  if (meta.account_type) return [meta.account_type as Role];

  return [];
};

// Returns an error message, or null if it worked
export async function signUpWithRole(
  role: Role,
  fullName: string,
  email: string,
  password: string
): Promise<string | null> {
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        account_type: role,
        account_types: [role],
      },
    },
  });

  if (!error) return null;

  if (!error.message.toLowerCase().includes("already registered")) {
    return error.message;
  }

  // Email already exists: sign in and add this role to the same account
  const { data, error: signInError } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (signInError || !data.user) {
    return "This email is already registered. Use the same password you used before.";
  }

  const roles = getRoles(data.user);

  if (roles.includes(role)) {
    await supabase.auth.signOut();
    return `You already have a ${role} account. Please log in.`;
  }

  const { error: updateError } = await supabase.auth.updateUser({
    data: { account_type: role, account_types: [...roles, role] },
  });

  return updateError ? updateError.message : null;
}

// Returns an error message, or null if it worked
export async function loginWithRole(
  role: Role,
  email: string,
  password: string
): Promise<string | null> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user) return error?.message ?? "Login failed";

  const roles = getRoles(data.user);

  if (!roles.includes(role)) {
    await supabase.auth.signOut();
    return `This is not a ${role} account. Please sign up as a ${role}.`;
  }

  // Remember which role is being used now (the nav buttons depend on it)
  const { error: updateError } = await supabase.auth.updateUser({
    data: { account_type: role, account_types: roles },
  });

  return updateError ? updateError.message : null;
}