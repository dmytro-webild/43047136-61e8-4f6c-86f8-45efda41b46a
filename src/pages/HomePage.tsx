import AboutTextSplit from '@/components/sections/about/AboutTextSplit';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeaturesBorderGlow from '@/components/sections/features/FeaturesBorderGlow';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import MetricsFeatureCards from '@/components/sections/metrics/MetricsFeatureCards';
import PricingLayeredCards from '@/components/sections/pricing/PricingLayeredCards';
import SocialProofMarquee from '@/components/sections/social-proof/SocialProofMarquee';
import { Globe, Shield, Zap } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroOverlay
      tag="DeFi's Ultimate Leverage Hub"
      title="Trade Assets with 500x Precision"
      description="Access global markets including FX, metals, commodities, and crypto with zero-fee, high-leverage trading on Avantis."
      primaryButton={{
        text: "Start Trading",
        href: "https://app.avantisfi.com",
      }}
      secondaryButton={{
        text: "View Documentation",
        href: "#",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/ai-powered-device-concept_23-2151924115.jpg"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutTextSplit
      title="Redefining Decentralized Finance"
      descriptions={[
        "Avantis empowers traders to move beyond simple swaps. We provide a robust platform for hedging and high-leverage positioning on non-crypto assets.",
        "By utilizing sophisticated price feeds and risk management, we deliver a superior DeFi experience that rivals the traditional financial ecosystem.",
        "Built on the Arbitrum network, our protocol ensures fast execution, minimal latency, and institutional-grade reliability.",
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="features" data-section="features">
    <SectionErrorBoundary name="features">
          <FeaturesBorderGlow
      tag="Protocol Advantages"
      title="Built for Serious Traders"
      description="Experience institutional-grade trading tools designed for the decentralized world."
      features={[
        {
          icon: Zap,
          title: "500x Leverage",
          description: "Maximize your position potential on crypto, FX, and commodities.",
        },
        {
          icon: Shield,
          title: "Zero-Fee Trading",
          description: "Trade without hidden costs and take full control of your margins.",
        },
        {
          icon: Globe,
          title: "Global Asset Classes",
          description: "Diversify your portfolio with metals, commodities, and fiat pairs.",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsFeatureCards
      tag="Platform Scale"
      title="Powering Global DeFi Volume"
      description="Real-time insights into our protocol's activity and performance metrics."
      metrics={[
        {
          value: "$10B+",
          title: "Volume Traded",
          features: [
            "Aggregated liquidity pools",
            "High-frequency settlement",
            "Asset-diverse exposure",
          ],
        },
        {
          value: "24/7",
          title: "Market Access",
          features: [
            "Always-on infrastructure",
            "Continuous trading hours",
            "Global node coverage",
          ],
        },
        {
          value: "<10ms",
          title: "Latency",
          features: [
            "Optimized path routing",
            "Arbitrum-native speed",
            "Instant order finality",
          ],
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="social-proof" data-section="social-proof">
    <SectionErrorBoundary name="social-proof">
          <SocialProofMarquee
      tag="Backed By"
      title="Industry Leaders & Partners"
      description="Join thousands of traders backed by top-tier innovators."
      names={[
        "Arbitrum",
        "Chainlink",
        "Pyth",
        "LBank",
        "OKX",
        "MEXC",
        "Binance Labs",
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="pricing" data-section="pricing">
    <SectionErrorBoundary name="pricing">
          <PricingLayeredCards
      tag="Fee Structure"
      title="Transparent Cost Model"
      description="We believe in zero-fee entry and transparent margin execution."
      plans={[
        {
          tag: "Standard",
          price: "$0",
          description: "No entry fees for standard leverage positions.",
          primaryButton: {
            text: "Get Started",
            href: "#",
          },
          features: [
            "Zero trading fees",
            "Full market access",
            "Standard leverage",
          ],
        },
        {
          tag: "Pro",
          price: "Custom",
          description: "Institutional-grade tools for advanced liquidity providers.",
          primaryButton: {
            text: "Contact Sales",
            href: "#contact",
          },
          features: [
            "Zero slippage focus",
            "VIP margin tiers",
            "Dedicated API access",
          ],
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqSplitMedia
      tag="Support"
      title="Frequently Asked Questions"
      description="Everything you need to know about the Avantis trading experience."
      items={[
        {
          question: "What is the leverage limit?",
          answer: "Avantis supports up to 500x leverage on select asset pairs, providing unparalleled control.",
        },
        {
          question: "Which networks are supported?",
          answer: "We are currently deployed on the Arbitrum network to provide low fees and fast finality.",
        },
        {
          question: "Are there hidden trading fees?",
          answer: "No. Our protocol operates on a transparent, low-cost margin model with zero hidden fees.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/3d-cryptocurrency-rendering-design_23-2149074560.jpg"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Get Started"
      text="Ready to trade the next generation of global assets?"
      primaryButton={{
        text: "Launch App",
        href: "https://app.avantisfi.com",
      }}
      secondaryButton={{
        text: "Read the Docs",
        href: "#",
      }}
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
