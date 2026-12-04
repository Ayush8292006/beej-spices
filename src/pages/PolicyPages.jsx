import React from 'react';
import { siteConfig } from '../config/site.config';
import { usePageSeo } from '../utils/seo';

const POLICY_COPY = {
  privacy: {
    title: 'Privacy Policy',
    path: '/privacy-policy',
    updated: 'Draft Template — Legal review required before launch',
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'We collect contact and delivery details (such as name, phone number, email address, and shipping PIN code/address) solely to process orders, respond to partnership enquiries, and share requested updates.',
      },
      {
        heading: '2. Payments & Security',
        body: 'Online payments are processed through PCI-compliant third-party payment gateways. Beej Spices does not store raw card numbers or UPI PINs on its servers.',
      },
      {
        heading: '3. Contact for Privacy Requests',
        body: `For data deletion or privacy queries, write to ${siteConfig.contact.email}.`,
      },
    ],
  },
  terms: {
    title: 'Terms of Use',
    path: '/terms',
    updated: 'Draft Template — Legal review required before launch',
    sections: [
      {
        heading: '1. Storefront & Pricing',
        body: 'Product availability, pack sizes, and prices are subject to change without prior notice. All packaged food items carry FSSAI disclosures and batch markings.',
      },
      {
        heading: '2. Business & Partnership Enquiries',
        body: 'Partnership, franchise, distributorship, and private-label terms are governed by separate written commercial agreements.',
      },
    ],
  },
  shipping: {
    title: 'Shipping Policy',
    path: '/shipping-policy',
    updated: 'Draft Template — Confirm courier SLA before launch',
    sections: [
      {
        heading: '1. Dispatch & Transit Times',
        body: 'Orders are packed fresh at our Arandkhera, Kota facility or NCR hub and typically arrive within 2–3 business days in Delhi NCR/Rajasthan, 3–5 days in metros, and 5–7 days across the rest of India.',
      },
      {
        heading: '2. Shipping Charges & Free Delivery',
        body: `Free standard shipping applies on prepaid orders of ₹${siteConfig.ecommerce.freeShippingThreshold} and above. Cash on Delivery (COD) is subject to serviceable PINs and order limits configured in site.config.js.`,
      },
    ],
  },
  returns: {
    title: 'Cancellation & Returns Policy',
    path: '/cancellation-returns',
    updated: 'Draft Template — Legal review required before launch',
    sections: [
      {
        heading: '1. Order Cancellation',
        body: 'Orders may be cancelled prior to dispatch by contacting customer care on WhatsApp or email with your order ID.',
      },
      {
        heading: '2. Food Product Returns & Damaged Packs',
        body: 'Because spices and foods are consumable hygiene items, opened packs cannot be returned unless damaged, defective, or incorrect upon delivery. Report transit damage within 48 hours of delivery with a clear photo.',
      },
    ],
  },
};

export function PolicyPage({ type = 'privacy' }) {
  const doc = POLICY_COPY[type] || POLICY_COPY.privacy;

  usePageSeo({
    title: doc.title,
    description: `${doc.title} for Beej Spices (${siteConfig.brand.domain}).`,
    path: doc.path,
  });

  return (
    <main className="bg-ivory texture-paper min-h-screen py-12 sm:py-16">
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[16px] bg-white border border-forest/10 p-6 sm:p-10 shadow-card space-y-6">
          <div>
            <p className="eyebrow text-terracotta mb-1">{doc.updated}</p>
            <h1 className="heading-xl font-serif text-forest">{doc.title}</h1>
          </div>
          {doc.sections.map((s) => (
            <section key={s.heading} className="space-y-2">
              <h2 className="font-serif font-semibold text-lg text-forest">{s.heading}</h2>
              <p className="text-sm text-ink-muted leading-relaxed">{s.body}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
