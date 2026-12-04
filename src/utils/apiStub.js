import { siteConfig } from '../config/site.config';
import { trackEvent } from './analytics';

export function sanitizeText(input, maxLen = 400) {
  return String(input || '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

export function validateLeadPayload(payload) {
  // Honeypot anti-spam trap: if hidden field is filled by bot, silently reject
  if (payload.website_hp && String(payload.website_hp).trim().length > 0) {
    return { valid: false, isBot: true, error: 'Spam check failed.' };
  }

  const name = sanitizeText(payload.name, 100);
  const email = sanitizeText(payload.email, 120);
  const phone = sanitizeText(payload.phone, 30);

  if (name.length < 2) {
    return { valid: false, error: 'Please enter your full name.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  if (phone && phone.replace(/\D/g, '').length < 7) {
    return { valid: false, error: 'Please enter a valid phone / WhatsApp number.' };
  }

  return { valid: true };
}

/**
 * Submits all enquiries (Contact, Partnership, Private Label, Newsletter)
 * to the single /api/lead endpoint stub.
 *
 * TODO (Backend Integration):
 * 1. Implement POST /api/lead serverless function (Vercel / Netlify / Cloud Run).
 * 2. Verify reCAPTCHA / Turnstile token if enabled.
 * 3. Trigger transactional email notification to ps@beejse.com.
 * 4. Trigger WhatsApp Business API / CRM alert to +91 85719 04939.
 */
export async function submitLead(rawPayload) {
  const check = validateLeadPayload(rawPayload);
  if (!check.valid) {
    if (check.isBot) {
      return { ok: true, mode: 'honeypot_ignored' };
    }
    throw new Error(check.error);
  }

  const cleanPayload = {
    source: sanitizeText(rawPayload.source || 'website', 60),
    businessType: sanitizeText(rawPayload.businessType || 'General', 80),
    name: sanitizeText(rawPayload.name, 100),
    phone: sanitizeText(rawPayload.phone, 30),
    email: sanitizeText(rawPayload.email, 120),
    cityCountry: sanitizeText(rawPayload.cityCountry, 120),
    message: sanitizeText(rawPayload.message, 1000),
    submittedAt: new Date().toISOString(),
  };

  try {
    const res = await fetch(siteConfig.api.leadEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cleanPayload),
    });

    if (!res.ok) {
      // Static preview fallback when /api/lead backend is not yet wired
      throw new Error('STATIC_STUB');
    }

    trackEvent('generate_lead', {
      lead_source: cleanPayload.source,
      business_type: cleanPayload.businessType,
    });
    return { ok: true, mode: 'live', data: cleanPayload };
  } catch {
    // Graceful static-site demo acknowledgement without losing validation
    trackEvent('generate_lead', {
      lead_source: cleanPayload.source,
      business_type: cleanPayload.businessType,
      mode: 'stub',
    });
    return { ok: true, mode: 'stub', data: cleanPayload };
  }
}
