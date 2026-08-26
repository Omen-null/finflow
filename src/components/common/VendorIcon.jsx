import React, { useState } from 'react';
import {
  CreditCard,
  Building2,
  Send,
  ArrowDownLeft,
  ArrowUpRight,
  Landmark,
  Banknote,
  Receipt,
} from 'lucide-react';

const BRAND_DEFS = {
  aws: {
    name: 'AWS',
    domain: 'aws.amazon.com',
    simpleIcon: 'amazonwebservices',
    color: '#FF9900',
    renderSvg: (className) => (
      <svg viewBox="0 0 24 24" className={className} fill="none">
        <path
          d="M6.9 14.5c-.8 0-1.4-.2-1.9-.6-.4-.4-.7-.9-.7-1.6 0-.7.2-1.3.7-1.7.5-.4 1.2-.6 2.1-.6.7 0 1.4.1 1.9.3v.4c0 1-.2 1.8-.7 2.4-.4.8-.9 1.4-1.4 1.4zm5.7-4.1c-.2-.6-.5-1.1-1-1.4-.5-.3-1.1-.5-1.9-.5-1 0-1.8.3-2.5.9-.6.6-1 1.4-1 2.3 0 .9.3 1.7.9 2.3.6.6 1.4.9 2.5.9.8 0 1.4-.2 1.9-.5.5-.3.8-.8 1-1.4h1.7c-.2 1.1-.8 2-1.6 2.6-.8.6-1.9 1-3.1 1-1.5 0-2.8-.5-3.8-1.4-1-.9-1.5-2.2-1.5-3.8 0-1.6.5-2.9 1.5-3.8 1-.9 2.3-1.4 3.8-1.4 1.2 0 2.2.3 3 .9.8.6 1.3 1.5 1.5 2.5h-1.9z"
          fill="#FF9900"
        />
        <path
          d="M19.8 17.5c-2.4 1.8-5.7 2.7-9.8 2.7-4.5 0-8.2-1.3-11.2-3.8-.3-.3-.1-.7.2-.5 3 1.7 6.4 2.6 10.1 2.6 3.6 0 7-1 9.5-2.7.4-.3.7.1.2.7z"
          fill="#FF9900"
        />
        <path
          d="M20.9 16.2c-.3-.4-2-.2-3-.1-.3 0-.4-.3-.1-.5 1.7-1.2 4.4-.8 4.7-.4.3.4-.1 3.1-1.7 4.5-.3.2-.5.1-.4-.2.4-1 .8-2.9.5-3.3z"
          fill="#FF9900"
        />
      </svg>
    ),
  },
  github: {
    name: 'GitHub',
    domain: 'github.com',
    simpleIcon: 'github',
    color: '#24292F',
    renderSvg: (className) => (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  upwork: {
    name: 'Upwork',
    domain: 'upwork.com',
    simpleIcon: 'upwork',
    color: '#14A800',
    renderSvg: (className) => (
      <svg viewBox="0 0 24 24" className={className} fill="#14A800">
        <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-3.254 0-5.263 2.378-5.748 4.675-1.168-1.745-1.921-3.83-2.176-5.467H7.669v7.94c0 1.956-1.585 3.541-3.541 3.541S.587 14.122.587 12.166V4.226H0v7.94c0 3.254 2.646 5.9 5.9 5.9 3.254 0 5.9-2.646 5.9-5.9v-.818c.287.97.777 2.01 1.472 2.977l-1.892 8.948h3.048l1.353-6.402c.983.652 2.124 1.053 3.38 1.053 3.738 0 6.779-3.041 6.779-6.779s-3.041-6.78-6.779-6.78z" />
      </svg>
    ),
  },
  stripe: {
    name: 'Stripe',
    domain: 'stripe.com',
    simpleIcon: 'stripe',
    color: '#635BFF',
    renderSvg: (className) => (
      <svg viewBox="0 0 24 24" className={className} fill="#635BFF">
        <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697.5 12.522.5 6.467.5 2.395 3.68 2.395 8.528c0 5.86 5.378 6.963 8.878 8.163 2.455.845 3.27 1.554 3.27 2.502 0 .991-.87 1.477-2.348 1.477-2.624 0-5.59-1.222-7.51-2.288L3.79 24c2.046.907 4.98 1.5 8.158 1.5 6.307 0 10.657-3.024 10.657-8.083 0-6.072-5.448-7.142-8.629-8.267z" />
      </svg>
    ),
  },
  figma: {
    name: 'Figma',
    domain: 'figma.com',
    simpleIcon: 'figma',
    color: '#F24E1E',
    renderSvg: (className) => (
      <svg viewBox="0 0 24 24" className={className}>
        <path d="M8 24c2.208 0 4-1.792 4-4v-4H8c-2.208 0-4 1.792-4 4s1.792 4 4 4z" fill="#0ACF83" />
        <path d="M4 12c0-2.208 1.792-4 4-4h4v8H8c-2.208 0-4-1.792-4-4z" fill="#A259FF" />
        <path d="M4 4c0-2.208 1.792-4 4-4h4v8H8c-2.208 0-4-1.792-4-4z" fill="#F24E1E" />
        <path d="M12 0h4c2.208 0 4 1.792 4 4s-1.792 4-4 4h-4V0z" fill="#FF7262" />
        <path d="M20 12c0 2.208-1.792 4-4 4s-4-1.792-4-4 1.792-4 4-4 4 1.792 4 4z" fill="#1ABCFE" />
      </svg>
    ),
  },
  google: {
    name: 'Google',
    domain: 'google.com',
    simpleIcon: 'google',
    color: '#4285F4',
    renderSvg: (className) => (
      <svg viewBox="0 0 24 24" className={className}>
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
      </svg>
    ),
  },
  slack: {
    name: 'Slack',
    domain: 'slack.com',
    simpleIcon: 'slack',
    color: '#4A154B',
    renderSvg: (className) => (
      <svg viewBox="0 0 24 24" className={className}>
        <path d="M6 15a2 2 0 1 1-2-2h2v2zm1 0a2 2 0 0 1 2-2 2 2 0 0 1 2 2v5a2 2 0 1 1-4 0v-5z" fill="#E01E5A" />
        <path d="M9 6a2 2 0 1 1 2-2v2H9zm0 1a2 2 0 0 1 2 2 2 2 0 0 1-2 2H4a2 2 0 1 1 0-4h5z" fill="#36C5F0" />
        <path d="M18 9a2 2 0 1 1 2 2h-2V9zm-1 0a2 2 0 0 1-2 2 2 2 0 0 1-2-2V4a2 2 0 1 1 4 0v5z" fill="#2EB67D" />
        <path d="M15 18a2 2 0 1 1-2 2v-2h2zm0-1a2 2 0 0 1-2-2 2 2 0 0 1 2-2h5a2 2 0 1 1 0 4h-5z" fill="#ECB22E" />
      </svg>
    ),
  },
  openai: {
    name: 'OpenAI',
    domain: 'openai.com',
    simpleIcon: 'openai',
    color: '#10A37F',
    renderSvg: (className) => (
      <svg viewBox="0 0 24 24" className={className} fill="#10A37F">
        <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.98 4.181a5.984 5.984 0 0 0-3.998 3.778 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.771-4.208 5.99 5.99 0 0 0 3.997-3.778 6.055 6.055 0 0 0-.746-6.193zM13.26 22.63a4.67 4.67 0 0 1-3.045-1.127l.15-.087 4.982-2.876a.715.715 0 0 0 .363-.62v-7.025l2.115 1.221v5.856a4.693 4.693 0 0 1-4.565 4.658zm-8.23-4.512a4.636 4.636 0 0 1-.618-3.185l.15.09 4.983 2.876c.224.13.363.37.363.62v2.441l-2.115-1.221a4.693 4.693 0 0 1-2.763-1.621zm-1.854-8.877a4.675 4.675 0 0 1 2.428-2.059l-.001.174v5.753a.717.717 0 0 0 .363.62l4.982 2.876-2.114 1.22-5.07-2.927a4.692 4.692 0 0 1-.588-5.657zm14.153 2.29-4.982-2.876a.715.715 0 0 0-.726 0l-4.982 2.876-2.114-1.22 5.07-2.928a4.692 4.692 0 0 1 7.62 1.928l.114.07v5.754a.717.717 0 0 0-.363.62l-2.115-1.221v-3.003zm2.593 6.448a4.677 4.677 0 0 1-2.428 2.06v-5.927a.717.717 0 0 0-.363-.62l-4.982-2.876 2.114-1.221 5.07 2.927a4.69 4.69 0 0 1 .589 5.657zm-6.289-4.043-2.492-1.439 2.492-1.438 2.492 1.438-2.492 1.439z" />
      </svg>
    ),
  },
  paypal: {
    name: 'PayPal',
    domain: 'paypal.com',
    simpleIcon: 'paypal',
    color: '#003087',
    renderSvg: (className) => (
      <svg viewBox="0 0 24 24" className={className}>
        <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944 2.41a.855.855 0 0 1 .843-.722h7.022c3.55 0 6.012 1.83 5.485 5.176-.445 2.827-2.483 4.415-5.32 4.415H9.68l-1.49 8.64a.64.64 0 0 1-.632.531l-.482-.113z" fill="#003087" />
        <path d="M9.13 14.887l1.09-6.91a.855.855 0 0 1 .843-.722h5.18c2.618 0 4.433 1.35 4.045 3.817-.445 2.827-2.483 4.415-5.32 4.415H11.68l-.918 5.32a.64.64 0 0 1-.632.531H7.544a.641.641 0 0 1-.633-.74l1.587-5.118.632-.593z" fill="#0079C1" />
      </svg>
    ),
  },
  apple: {
    name: 'Apple',
    domain: 'apple.com',
    simpleIcon: 'apple',
    color: '#A2AAAD',
    renderSvg: (className) => (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.85c.62-.75 1.04-1.8 0.92-2.85-.9.04-2 .6-2.65 1.35-.58.66-1.08 1.73-.95 2.76 1.01.08 2.05-.51 2.68-1.26z" />
      </svg>
    ),
  },
  linear: {
    name: 'Linear',
    domain: 'linear.app',
    simpleIcon: 'linear',
    color: '#5E6AD2',
    renderSvg: (className) => (
      <svg viewBox="0 0 24 24" className={className} fill="#5E6AD2">
        <path d="M3.565 18.423a10.457 10.457 0 0 1-1.55-5.11c0-5.794 4.696-10.49 10.49-10.49 1.867 0 3.626.488 5.148 1.345L3.565 18.423zm2.012 2.012L19.765 6.247c.857 1.522 1.345 3.281 1.345 5.148 0 5.794-4.696 10.49-10.49 10.49a10.457 10.457 0 0 1-5.043-1.45z" />
      </svg>
    ),
  },
  netflix: {
    name: 'Netflix',
    domain: 'netflix.com',
    simpleIcon: 'netflix',
    color: '#E50914',
    renderSvg: (className) => (
      <svg viewBox="0 0 24 24" className={className} fill="#E50914">
        <path d="M4 0h3.5v24H4V0zm12.5 0H20v24h-3.5V0zM8.5 0h3.3l3.8 24h-3.3L8.5 0z" />
      </svg>
    ),
  },
  spotify: {
    name: 'Spotify',
    domain: 'spotify.com',
    simpleIcon: 'spotify',
    color: '#1ED760',
    renderSvg: (className) => (
      <svg viewBox="0 0 24 24" className={className} fill="#1ED760">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
      </svg>
    ),
  },
  wise: {
    name: 'Wise',
    domain: 'wise.com',
    simpleIcon: 'wise',
    color: '#9FE870',
    renderSvg: (className) => (
      <svg viewBox="0 0 24 24" className={className} fill="#9FE870">
        <path d="M3.704 20.655L9.67 6.136H3.328L6.46 0h14.212l-7.79 17.653 3.655-8.498h4.135L13.12 24H8.448l3.195-7.427-7.939 4.082z" />
      </svg>
    ),
  },
};

/**
 * Authentic Brand Logo & Payment Channel Icon Renderer
 * Renders real high-res PNG/SVG brand logo imagery via official CDNs with embedded SVG fallback
 */
export const VendorIcon = ({ name = '', className = 'w-4.5 h-4.5', isIncome = false }) => {
  const [imageError, setImageError] = useState(false);
  const query = (name || '').toLowerCase().trim();

  let brandKey = null;
  if (query.includes('aws') || query.includes('amazon')) brandKey = 'aws';
  else if (query.includes('github') || query.includes('gh')) brandKey = 'github';
  else if (query.includes('upwork')) brandKey = 'upwork';
  else if (query.includes('stripe')) brandKey = 'stripe';
  else if (query.includes('figma')) brandKey = 'figma';
  else if (query.includes('google') || query.includes('gemini')) brandKey = 'google';
  else if (query.includes('slack')) brandKey = 'slack';
  else if (query.includes('openai') || query.includes('chatgpt')) brandKey = 'openai';
  else if (query.includes('paypal')) brandKey = 'paypal';
  else if (query.includes('apple')) brandKey = 'apple';
  else if (query.includes('linear')) brandKey = 'linear';
  else if (query.includes('netflix')) brandKey = 'netflix';
  else if (query.includes('spotify')) brandKey = 'spotify';
  else if (query.includes('wise')) brandKey = 'wise';

  if (brandKey) {
    const brand = BRAND_DEFS[brandKey];

    // If image hasn't errored out, load high-res real logo from unavatar / simpleicons
    if (!imageError) {
      return (
        <img
          src={`https://unavatar.io/${brand.domain}?fallback=https://cdn.simpleicons.org/${brand.simpleIcon}/${brand.color.replace('#', '')}`}
          alt={brand.name}
          loading="lazy"
          onError={() => setImageError(true)}
          className={`${className} object-contain inline-block flex-shrink-0 rounded-[4px]`}
        />
      );
    }

    // High fidelity embedded vector fallback
    return brand.renderSvg(`${className} inline-block flex-shrink-0`);
  }

  // Payment Channels & Banking Category Renderers
  if (query.includes('card') || query.includes('credit') || query.includes('corporate') || query.includes('debit')) {
    return <CreditCard className={`${className} text-blue-500`} />;
  }
  if (query.includes('wire') || query.includes('bank') || query.includes('deposit') || query.includes('lease') || query.includes('office')) {
    return <Building2 className={`${className} text-emerald-500`} />;
  }
  if (query.includes('transfer') || query.includes('payout')) {
    return <Send className={`${className} text-indigo-500`} />;
  }
  if (query.includes('cash') || query.includes('salary')) {
    return <Banknote className={`${className} text-amber-500`} />;
  }

  return isIncome ? (
    <ArrowDownLeft className={`${className} text-emerald-500`} />
  ) : (
    <ArrowUpRight className={`${className} text-rose-500`} />
  );
};

