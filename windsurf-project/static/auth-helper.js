// Simple Supabase Auth helper for static pages (OTP via Email or SMS)
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm'
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

export async function getSession() {
  const { data } = await supabase.auth.getSession()
  return data.session || null
}

export async function signOut() {
  await supabase.auth.signOut()
  localStorage.removeItem('role')
}

// Send OTP to email or phone. For SMS, enable phone auth and SMS provider in Supabase.
export async function sendOtp({ email, phone, redirectTo }) {
  if (!email && !phone) throw new Error('Provide email or phone')
  if (email) {
    // Email: pass in emailRedirectTo for magic link; also request code-type for verify
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: redirectTo || window.location.origin + '/static/index.html',
        shouldCreateUser: true,
      },
    })
    if (error) throw error
    return { channel: 'email' }
  }
  if (phone) {
    const { error } = await supabase.auth.signInWithOtp({
      phone,
      options: { channel: 'sms', shouldCreateUser: true },
    })
    if (error) throw error
    return { channel: 'sms' }
  }
}

// Verify OTP code for email or phone. Type can be 'sms' | 'email'.
export async function verifyOtp({ email, phone, token, type = 'sms' }) {
  if (!token) throw new Error('Enter the OTP code')
  // For email, Supabase supports "email" type with token
  const params = type === 'email'
    ? { email, token, type: 'email' }
    : { phone, token, type: 'sms' }
  const { data, error } = await supabase.auth.verifyOtp(params)
  if (error) throw error
  return data.session
}

export function setRole(role) { localStorage.setItem('role', role) }
export function getRole() { return localStorage.getItem('role') }

export async function requireAuth(expectedRole, loginHref) {
  const session = await getSession()
  const role = getRole()
  if (!session || (expectedRole && role !== expectedRole)) {
    window.location.href = loginHref
    return null
  }
  return { session, role }
}
