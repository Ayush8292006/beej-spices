import { siteConfig } from '../config/site.config';

export function formatINR(amount) {
  const num = Number(amount) || 0;
  return `${siteConfig.ecommerce.currencySymbol}${num.toLocaleString('en-IN')}`;
}

export function getPublishedProducts(products) {
  return (products || []).filter((p) => p.published === true);
}

export function getDefaultVariant(product) {
  if (!product?.variants?.length) return { size: 'Standard', price: 0, mrp: 0, sku: 'NA', stockStatus: 'out_of_stock' };
  return product.variants.find((v) => v.stockStatus !== 'out_of_stock') || product.variants[0];
}

export function checkPinServiceability(pinCode, subtotal = 0) {
  const clean = String(pinCode || '').replace(/\D/g, '');
  if (!/^[1-9][0-9]{5}$/.test(clean)) {
    return {
      valid: false,
      serviceable: false,
      message: 'Please enter a valid 6-digit Indian PIN code.',
    };
  }

  if (siteConfig.ecommerce.unserviceablePins.includes(clean)) {
    return {
      valid: true,
      serviceable: false,
      pin: clean,
      message: `Delivery is currently unavailable for PIN ${clean}.`,
    };
  }

  const prefix2 = clean.slice(0, 2);
  const zones = siteConfig.ecommerce.shippingZones;
  const matchedZone =
    zones.find((z) => z.pinPrefixes.includes(prefix2)) || zones[zones.length - 1];

  const freeThreshold = siteConfig.ecommerce.freeShippingThreshold;
  const isFree = subtotal >= freeThreshold;
  const shippingCharge = isFree ? 0 : matchedZone.standardCharge;

  // Estimate delivery date from current date + zone max days
  const daysMatch = matchedZone.estimatedDays.match(/(\d+)\s*$/);
  const maxDays = daysMatch ? parseInt(daysMatch[1], 10) : 5;
  const estDate = new Date();
  estDate.setDate(estDate.getDate() + maxDays);
  const formattedDate = estDate.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });

  const codConfig = siteConfig.ecommerce.cod;
  const codAllowedByPin = !codConfig.excludedPinPrefixes.includes(prefix2);

  return {
    valid: true,
    serviceable: true,
    pin: clean,
    zoneName: matchedZone.name,
    estimatedDays: matchedZone.estimatedDays,
    estimatedDate: formattedDate,
    shippingCharge,
    standardCharge: matchedZone.standardCharge,
    isFreeShipping: isFree,
    codAllowedByPin,
    message: `Deliverable to ${clean} (${matchedZone.name}) by ${formattedDate}.`,
  };
}

export function evaluateCoupon(rawCode, subtotal) {
  const code = String(rawCode || '').trim().toUpperCase();
  if (!code) {
    return { valid: false, discount: 0, message: 'Enter a coupon code.' };
  }

  const found = siteConfig.ecommerce.discountCodes.find(
    (c) => c.code.toUpperCase() === code && c.active
  );

  if (!found) {
    return { valid: false, discount: 0, message: `Coupon "${code}" is not valid.` };
  }

  if (subtotal < found.minSubtotal) {
    return {
      valid: false,
      discount: 0,
      message: `Minimum order of ${formatINR(found.minSubtotal)} required for ${found.code}.`,
    };
  }

  let discount =
    found.type === 'percent'
      ? Math.round((subtotal * found.value) / 100)
      : found.value;

  if (found.maxDiscount) {
    discount = Math.min(discount, found.maxDiscount);
  }

  return {
    valid: true,
    code: found.code,
    discount,
    description: found.description,
    message: `Applied ${found.code}: saved ${formatINR(discount)}.`,
  };
}

export function checkCodEligibility(netAmount, pinResult) {
  const { cod } = siteConfig.ecommerce;
  if (!cod.enabled) {
    return { eligible: false, fee: 0, reason: 'Cash on Delivery is currently disabled.' };
  }
  if (pinResult && pinResult.valid && !pinResult.codAllowedByPin) {
    return {
      eligible: false,
      fee: 0,
      reason: `Prepaid only for PIN ${pinResult.pin}.`,
    };
  }
  if (netAmount < cod.minOrderAmount) {
    return {
      eligible: false,
      fee: 0,
      reason: `COD available on orders ${formatINR(cod.minOrderAmount)} and above.`,
    };
  }
  if (netAmount > cod.maxOrderAmount) {
    return {
      eligible: false,
      fee: 0,
      reason: `COD is capped at ${formatINR(cod.maxOrderAmount)}. Please use UPI or Card.`,
    };
  }
  return {
    eligible: true,
    fee: cod.fee,
    reason: `COD available (+${formatINR(cod.fee)} handling fee).`,
  };
}

export function calculateGstBreakup(taxableOrInclusiveAmount) {
  const rate = siteConfig.ecommerce.gstRatePercent;
  if (siteConfig.ecommerce.pricesIncludeGst) {
    const base = Math.round((taxableOrInclusiveAmount * 100) / (100 + rate));
    const gstTotal = taxableOrInclusiveAmount - base;
    const cgst = Math.round((gstTotal / 2) * 100) / 100;
    const sgst = Math.round((gstTotal - cgst) * 100) / 100;
    return { rate, base, gstTotal, cgst, sgst, inclusive: true };
  }
  const gstTotal = Math.round((taxableOrInclusiveAmount * rate) / 100);
  const cgst = Math.round((gstTotal / 2) * 100) / 100;
  const sgst = Math.round((gstTotal - cgst) * 100) / 100;
  return { rate, base: taxableOrInclusiveAmount, gstTotal, cgst, sgst, inclusive: false };
}
