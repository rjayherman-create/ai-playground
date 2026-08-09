import React, { useState } from 'react';
import { Check, Sparkles, Building, Users, Heart, ShieldCheck } from 'lucide-react';

export const PricingPage: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [checkoutStatus, setCheckoutStatus] = useState<string | null>(null);

  const plans = [
    {
      id: 'free',
      name: 'FREE INTRO',
      target: 'Individual Seniors',
      price: '$0',
      period: 'forever',
      description: 'The perfect way to try your first AI activities without any commitment.',
      features: [
        '5 Intro Video Lessons',
        'Daily Fun Picker',
        'Basic 1960s Trivia',
        'Ask AI Anything (Limited)',
        'Standard Accessibility Tools'
      ],
      cta: 'Current Plan',
      popular: false
    },
    {
      id: 'family_plus',
      name: 'FAMILY PLUS',
      target: 'Families & Grandparents',
      price: billingCycle === 'annual' ? '$9' : '$12',
      period: '/month',
      description: 'Unlimited family memories, recipes, photo stories, and bedtime stories.',
      features: [
        'Unlimited AI Activities',
        'Our Family Story 12-Chapter Keepsake',
        'Family Recipe Keeper & Cookbook',
        'Old Photo Story Preserver',
        'Voice Recording & Polished Keepsakes',
        'Full Scam Detective Access'
      ],
      cta: 'Start Family Trial',
      popular: false
    },
    {
      id: 'activity_director',
      name: 'ACTIVITY DIRECTOR',
      target: 'Senior Communities & Centers',
      price: billingCycle === 'annual' ? '$49' : '$59',
      period: '/month per director',
      description: 'Ready-to-run group programs for television, projectors, and large displays.',
      features: [
        'Group Presentation Mode (Large Screen)',
        'Instant 2-Click Session Builder',
        'Full 17+ Activity Library & New Weekly Updates',
        'Weekly Program Planner & Calendar',
        'Printable Activity Guides (PDF/Paper)',
        'Zero Resident Logins Required',
        'After-Session Ratings & Smart Recommendations'
      ],
      cta: 'Start 14-Day Community Trial',
      popular: true
    },
    {
      id: 'community',
      name: 'COMMUNITY MULTI-STAFF',
      target: 'Senior Living Residences',
      price: billingCycle === 'annual' ? '$149' : '$179',
      period: '/month',
      description: 'For communities with multiple activity staff, memory care, and life enrichment directors.',
      features: [
        'Unlimited Staff & Activity Director Logins',
        'Shared Community Programming Library',
        'Multi-Room Television Support',
        'Central Monthly Calendar Management',
        'Director Analytics & Engagement Dashboard',
        'Custom Community Seasonal Themes'
      ],
      cta: 'Equip Entire Community',
      popular: false
    }
  ];

  const handleCheckout = (planId: string) => {
    setCheckoutStatus(`Initializing Stripe-ready checkout for ${planId.toUpperCase()}...`);
    setTimeout(() => {
      setCheckoutStatus(`✅ Welcome! Your ${planId.toUpperCase()} subscription is now active in production demo mode.`);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 space-y-12 select-none">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs uppercase font-extrabold tracking-widest text-amber-800 bg-amber-100 px-4 py-1.5 rounded-full">
          Simple, Transparent Community Plans
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-navy-950">
          Plans for Communities & Families
        </h1>
        <p className="text-stone-600 text-lg font-medium">
          Ready-to-run group programs for activity directors, or cherished keepsakes for families.
        </p>

        {/* Annual / Monthly Switcher */}
        <div className="inline-flex items-center bg-stone-200 p-1.5 rounded-2xl border border-stone-300">
          <button
            onClick={() => setBillingCycle('annual')}
            className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              billingCycle === 'annual'
                ? 'bg-navy-950 text-white shadow-sm'
                : 'text-stone-700 hover:text-stone-950'
            }`}
          >
            Annual Billing (Save 20%)
          </button>
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              billingCycle === 'monthly'
                ? 'bg-navy-950 text-white shadow-sm'
                : 'text-stone-700 hover:text-stone-950'
            }`}
          >
            Monthly Billing
          </button>
        </div>
      </div>

      {checkoutStatus && (
        <div className="bg-emerald-100 border-2 border-emerald-500 text-emerald-950 p-4 rounded-2xl text-center font-bold text-base max-w-2xl mx-auto animate-in fade-in">
          {checkoutStatus}
        </div>
      )}

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 transition-all ${
              plan.popular
                ? 'bg-navy-950 text-white border-4 border-amber-400 shadow-2xl scale-105'
                : 'bg-white text-navy-950 border-2 border-stone-200 shadow-warm-md'
            }`}
          >
            <div className="space-y-4">
              {plan.popular && (
                <span className="text-[11px] uppercase font-black tracking-widest text-stone-950 bg-amber-400 px-3 py-1 rounded-full inline-block">
                  ⭐ MOST POPULAR FOR COMMUNITIES
                </span>
              )}

              <div>
                <h3 className="text-xl font-extrabold">{plan.name}</h3>
                <span className="text-xs text-amber-500 font-bold block">{plan.target}</span>
              </div>

              <div className="flex items-baseline gap-1">
                <span className="text-4xl sm:text-5xl font-black font-sans">{plan.price}</span>
                <span className={`text-xs ${plan.popular ? 'text-stone-300' : 'text-stone-500'}`}>{plan.period}</span>
              </div>

              <p className={`text-xs ${plan.popular ? 'text-stone-300' : 'text-stone-600'} leading-relaxed`}>
                {plan.description}
              </p>

              {/* Features List */}
              <div className="space-y-2.5 pt-4 border-t border-stone-700/50">
                {plan.features.map((feat, fi) => (
                  <div key={fi} className="flex items-start gap-2 text-xs font-medium">
                    <Check className={`w-4 h-4 shrink-0 mt-0.5 ${plan.popular ? 'text-amber-400' : 'text-emerald-600'}`} />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => handleCheckout(plan.id)}
              className={`btn-senior w-full text-sm font-extrabold ${
                plan.popular
                  ? 'bg-amber-400 text-stone-950 hover:bg-amber-300 shadow-xl'
                  : 'bg-emerald-700 text-white hover:bg-emerald-800'
              }`}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
