"use client";

import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { VentureOverview } from "@/components/VentureOverview";
import { ProjectIndex } from "@/components/ProjectIndex";
import { ProjectDetail } from "@/components/ProjectDetail";
import {
  AutoCDAVisual,
  MithrilVisual,
  ThemisVisual,
  SubscrybeVisual,
  BB84Visual,
  ArgusVisual,
  LimboVisual,
  MoriaVisual,
} from "@/components/ProjectVisuals";
import {
  Expertise,
  About,
  TechCarousel,
  Achievements,
  Philosophy,
  Contact,
} from "@/components/FooterSections";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <VentureOverview />
      <ProjectIndex />

      {/* Slide 4: AutoCDA */}
      <ProjectDetail
        id="autocda"
        title="AutoCDA"
        tagline="Designing circuits takes hours. AutoCDA does it in 5 seconds using AI."
        problem="Hardware engineers waste 60% of their time on repetitive circuit design tasks."
        solution="Natural language → Working circuits. AI-powered automation that makes hardware design as fast as writing code."
        market="- $12B EDA market\n- 1M+ KiCad users globally\n- Growing hardware ecosystem"
        status="Beta testing with engineering teams\nSeeking: Seed funding, design tool partnerships"
        techStack={["Claude 3.5 Sonnet", "SKiDL", "KiCad API", "React"]}
        tags={["AI AUTOMATION", "HARDWARE", "SAAS", "SEED STAGE"]}
        visual={<AutoCDAVisual />}
        githubUrl="https://github.com/dwiraj6/AutoCDA"
        layout="asymmetric"
      />

      {/* Slide 5: MITHRIL */}
      <ProjectDetail
        id="mithril"
        title="MITHRIL"
        tagline="Businesses lose customers to complicated ordering. MITHRIL makes it simple—no chatbots, just buttons that work."
        problem="Small businesses struggle with expensive, unreliable AI chatbots that confuse customers. They need simple automation that just works."
        solution="WhatsApp-native platform using button-driven workflows for bookings, orders, payments, and loyalty. Reliable, low-cost, easy to deploy. AI optional, not required."
        market="- 200M+ businesses globally\n- $3.2B conversational commerce\n- 90% smartphone penetration"
        status="MVP development, validating with local businesses\nSeeking: Pre-seed funding, WhatsApp API partnerships"
        techStack={["WhatsApp Business API", "Webhook Automation", "Payment Gateway", "UI Builder"]}
        tags={["SAAS", "COMMERCE", "WHATSAPP", "PRE-SEED"]}
        visual={<MithrilVisual />}
        isFlipped
      />

      {/* Slide 6: THEMIS */}
      <ProjectDetail
        id="themis"
        title="THEMIS"
        tagline="AI-powered geospatial intelligence that tells city planners exactly where infrastructure is needed—backed by real data."
        problem="Cities waste billions building infrastructure in the wrong locations due to poor data analysis."
        solution="Process millions of geospatial data points to identify underserved areas and recommend optimal locations for new facilities."
        market="- $85B smart city market\n- 500+ cities globally\n- Government spending +12% YoY"
        status="Pilot-ready, seeking government partnerships\nSeeking: Pre-seed funding, smart city partnerships"
        techStack={["React", "OpenStreetMap", "Geospatial AI", "Leaflet"]}
        tags={["AI", "GOVTECH", "SMART CITIES", "SAAS", "PRE-SEED"]}
        visual={<ThemisVisual />}
      />

      {/* Slide 7: Subscrybe */}
      <ProjectDetail
        id="subscrybe"
        title="Subscrybe"
        tagline="Privacy-first subscription management on Cardano with automated smart contracts and transparent revenue tracking."
        problem="Subscription businesses lose 9% revenue to payment failures and lack transparent analytics."
        solution="Cardano-based subscription vaults with automated payment routing, 2.5% PSP commission model, and real-time merchant analytics dashboard."
        market="- $650B global subscription economy\n- Payment failure rates: 9-15%\n- Growing DeFi adoption"
        status="Hackathon finalist, exploring pilot partnerships"
        techStack={["Cardano L1", "Plutus", "Next.js 14", "TypeScript", "Tailwind CSS", "Recharts"]}
        tags={["BLOCKCHAIN", "FINTECH", "WEB3", "DEFI", "FINALIST"]}
        visual={<SubscrybeVisual />}
        recognition="Finalist - Cardano Blockchain Hackathon"
        githubUrl="https://github.com/dwiraj6/Subscrybe"
        layout="centered"
      />

      {/* Slide 8: BB84 */}
      <ProjectDetail
        id="bb84"
        title="BB84"
        tagline="Quantum key distribution protocol that detects eavesdroppers through the laws of physics—not just encryption algorithms."
        problem="Traditional encryption is vulnerable to quantum computers. BB84 provides provable security based on physics."
        solution="Complete web implementation of BB84 protocol with eavesdropping detection (QBER), real-time visualization, and multi-node distribution."
        status="IBM Qiskit Advocate (ID: 116901)\nWinner: IISc × IBM Qiskit Fall Fest 2024"
        techStack={["IBM Qiskit", "Flask REST API", "React", "NumPy", "Matplotlib"]}
        tags={["QUANTUM COMPUTING", "SECURITY", "RESEARCH", "WINNER"]}
        visual={<BB84Visual />}
        recognition="Winner - IISc × IBM Qiskit Fall Fest 2024"
        githubUrl="https://github.com/dwiraj6/bb84QKD"
      />

      {/* Slide 9: ARGUS */}
      <ProjectDetail
        id="argus"
        title="ARGUS"
        tagline="Banks lose $32B annually to fraud. ARGUS catches it before it happens—across every touchpoint."
        problem="Traditional fraud detection has 70% false positive rates and misses sophisticated multi-channel attacks."
        solution="Multimodal AI analyzing transactions, biometrics, behavior, and device fingerprints simultaneously across payments and KYC."
        market="- $63B fraud detection market\n- $32B annual loss for FIs\n- Regulatory pressure +25% YoY"
        status="Early development, validating with fintech advisors\nSeeking: Seed funding, banking partnerships"
        techStack={["PyTorch", "TensorFlow", "Multi-modal Transformers", "Real-time ML Pipelines"]}
        tags={["FINTECH", "AI/ML", "ENTERPRISE", "CONCEPT", "SEED STAGE"]}
        visual={<ArgusVisual />}
        recognition="CONCEPT STAGE"
        layout="centered"
      />

      {/* Slide 10: LIMBO */}
      <ProjectDetail
        id="limbo"
        title="LIMBO"
        tagline="AI companion with circadian rhythms that processes memories during sleep cycles—exploring human-AI emotional interfaces."
        problem="AI systems lack genuine temporal context and emotional evolution over time."
        solution="Built AI system with 4 consciousness states: Awake, Drowsy, Dreaming, and Waking. Features Personality evolution and memory consolidation."
        status="Built for understanding human-AI emotional dynamics and consciousness simulation."
        techStack={["React", "TypeScript", "Zustand", "LangGraph", "OpenRouter API", "Three.js"]}
        tags={["AI RESEARCH", "EXPERIMENTAL", "3D", "EMOTIONAL AI"]}
        visual={
          <Suspense fallback={<div className="w-full h-full bg-[#1a1a1a] flex items-center justify-center font-mono">LOADING_3D_NEURAL_NET...</div>}>
            <LimboVisual />
          </Suspense>
        }
        githubUrl="https://github.com/dwiraj6/Ai-That-Dreams-Emotional-Comapnion"
        layout="asymmetric"
      />

      {/* Slide 11: MORIA */}
      <ProjectDetail
        id="moria"
        title="MORIA"
        tagline="Exploring quantum algorithms for portfolio optimization—where quantum advantage might actually matter."
        problem="Classical optimization struggles with large-scale financial correlation matrices and non-linear constraints."
        solution="Testing quantum algorithms (QAOA, VQE) against classical baselines for portfolio optimization and feature extraction."
        status="Documenting where quantum helps, where it doesn't, and what problems actually benefit from quantum speedup."
        techStack={["IBM Qiskit", "PennyLane", "scikit-learn", "yfinance", "Python"]}
        tags={["QUANTUM", "FINANCE", "RESEARCH", "ML"]}
        visual={<MoriaVisual />}
        githubUrl="#"
        layout="centered"
      />

      <Expertise />
      <About />
      <TechCarousel />
      <Achievements />
      <Philosophy />
      <Contact />
    </main>
  );
}
