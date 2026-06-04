export type EmailVerificationResult = {
  valid: boolean;
  message: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmailSyntax(email: string) {
  return EMAIL_PATTERN.test(email.trim());
}

export async function hasDeliverableDomain(email: string): Promise<boolean> {
  const domain = email.trim().split("@")[1];
  if (!domain) {
    return false;
  }

  const response = await fetch(
    `https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=MX`,
    {
      headers: { accept: "application/dns-json" },
    },
  );

  if (!response.ok) {
    return false;
  }

  const payload = (await response.json()) as { Answer?: Array<{ type?: number; data?: string }> };
  return Array.isArray(payload.Answer) && payload.Answer.length > 0;
}
