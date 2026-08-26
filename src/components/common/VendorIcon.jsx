import React, { useState } from 'react';
import {
  CreditCard,
  Building2,
  Send,
  ArrowDownLeft,
  ArrowUpRight,
} from 'lucide-react';

const BRAND_IMAGES = {
  aws: {
    name: 'AWS',
    imgUrl: 'https://cdn.simpleicons.org/amazonwebservices/FF9900',
    color: '#FF9900',
  },
  github: {
    name: 'GitHub',
    imgUrl: 'https://cdn.simpleicons.org/github',
    color: '#181717',
  },
  upwork: {
    name: 'Upwork',
    imgUrl: 'https://cdn.simpleicons.org/upwork/14A800',
    color: '#14A800',
  },
  stripe: {
    name: 'Stripe',
    imgUrl: 'https://cdn.simpleicons.org/stripe/635BFF',
    color: '#635BFF',
  },
  figma: {
    name: 'Figma',
    imgUrl: 'https://cdn.simpleicons.org/figma',
    color: '#F24E1E',
  },
  apple: {
    name: 'Apple',
    imgUrl: 'https://cdn.simpleicons.org/apple',
    color: '#000000',
  },
  google: {
    name: 'Google',
    imgUrl: 'https://cdn.simpleicons.org/google',
    color: '#4285F4',
  },
  slack: {
    name: 'Slack',
    imgUrl: 'https://cdn.simpleicons.org/slack',
    color: '#4A154B',
  },
  openai: {
    name: 'OpenAI',
    imgUrl: 'https://cdn.simpleicons.org/openai',
    color: '#412991',
  },
  paypal: {
    name: 'PayPal',
    imgUrl: 'https://cdn.simpleicons.org/paypal/003087',
    color: '#003087',
  },
};

/**
 * Real Brand Logo Image & Vector Renderer
 * Uses official brand vectors for AWS, GitHub, Upwork, Stripe, Figma, Apple, Google, Slack, OpenAI, PayPal
 */
export const VendorIcon = ({ name = '', className = 'w-4.5 h-4.5', isIncome = false }) => {
  const [loadFailed, setLoadFailed] = useState(false);
  const query = (name || '').toLowerCase().trim();

  let brandKey = null;
  if (query.includes('aws') || query.includes('amazon')) brandKey = 'aws';
  else if (query.includes('github') || query.includes('gh')) brandKey = 'github';
  else if (query.includes('upwork')) brandKey = 'upwork';
  else if (query.includes('stripe')) brandKey = 'stripe';
  else if (query.includes('figma')) brandKey = 'figma';
  else if (query.includes('apple')) brandKey = 'apple';
  else if (query.includes('google') || query.includes('gemini')) brandKey = 'google';
  else if (query.includes('slack')) brandKey = 'slack';
  else if (query.includes('openai') || query.includes('chatgpt')) brandKey = 'openai';
  else if (query.includes('paypal')) brandKey = 'paypal';

  if (brandKey && !loadFailed) {
    const brand = BRAND_IMAGES[brandKey];
    return (
      <img
        src={brand.imgUrl}
        alt={brand.name}
        loading="lazy"
        onError={() => setLoadFailed(true)}
        className={`${className} object-contain inline-block flex-shrink-0`}
      />
    );
  }

  // Payment Channels / Generic Fallbacks
  if (query.includes('card')) {
    return <CreditCard className={className} />;
  }
  if (query.includes('wire') || query.includes('bank') || query.includes('deposit')) {
    return <Building2 className={className} />;
  }
  if (query.includes('wise') || query.includes('transfer')) {
    return <Send className={className} />;
  }

  return isIncome ? <ArrowDownLeft className={className} /> : <ArrowUpRight className={className} />;
};
