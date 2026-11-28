import CompilerClient from "./CompilerClient";

export const metadata = {
  title: "Online C / C++ Compiler – Fast In-Browser WebAssembly IDE",
  description:
    "Free, zero-install online C & C++ compiler powered by WebAssembly (Clang). Compile, run, and debug C17, C11, C99, and C++20 programs directly in your browser with instant stdin support, zero server latency, and complete privacy.",
  keywords: [
    "online c compiler",
    "c++ online compiler",
    "webassembly c compiler",
    "run c in browser",
    "c online ide",
    "iit kharagpur pds compiler",
    "c17 compiler online",
    "c++20 compiler online",
    "online gcc compiler",
    "c programming compiler no install",
    "browser c runner with stdin",
    "cs10001 c compiler",
    "kodeinkgp compiler",
  ],
  alternates: {
    canonical: "/compiler",
  },
  openGraph: {
    title: "Online C / C++ Compiler – Fast WebAssembly Browser IDE | KodeinKGP",
    description:
      "Run C and C++ programs locally in your browser with zero latency. Powered by WebAssembly (Clang) with full standard library, custom stdin, and syntax error diagnostics.",
    url: "/compiler",
    type: "website",
    siteName: "KodeinKGP",
  },
  twitter: {
    card: "summary_large_image",
    title: "Online C / C++ Compiler – Fast WebAssembly Browser IDE",
    description:
      "Compile and execute C & C++ code privately on your device. Zero install, zero server delay, standard input support.",
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "KodeinKGP Online C / C++ Compiler",
  url: "https://kodeinkgp.in/compiler",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "All (Browser-based)",
  browserRequirements: "Requires WebAssembly compatible browser (Chrome, Edge, Firefox, Safari)",
  description:
    "High-performance client-side C and C++ browser compiler powered by WebAssembly and Clang. Zero installation, zero server round-trips, and full standard library execution.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  featureList: [
    "In-browser Clang/LLVM WebAssembly compiler",
    "Instant execution with zero network latency",
    "Strict ISO standard support: C17, C11, C99, and C++20, C++17, C++14",
    "Standard I/O (stdin input and stdout/stderr terminal)",
    "Precise compile error diagnostics with line-jump navigation",
    "Complete data privacy: source code never leaves the user device",
  ],
  provider: {
    "@type": "Organization",
    name: "KodeinKGP",
    url: "https://kodeinkgp.in",
  },
};

export default function CompilerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      <CompilerClient />
    </>
  );
}
