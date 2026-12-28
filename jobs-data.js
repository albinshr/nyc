const JOB_TARGETS = {
  updated: "Dec 28, 2026",
  audience: "Senior software engineer, 5 years of experience, Amazon SDE2/L5",
  note: "Experienced roles are rolling. These waves are recommended work order, not application deadlines. Apply within days when a well-matched posting appears, even outside the wave.",
  waves: [
    {
      id: "prepare",
      label: "Prepare",
      window: "Dec 29 to Jan 2",
      note: "Refresh the resume, ask for referrals, open LinkedIn to recruiters, and choose the first 12 applications."
    },
    {
      id: "wave1",
      label: "Wave 1",
      window: "Jan 5 to Jan 16",
      note: "Highest-fit companies first. Use referrals where possible. Do not wait for every referral before applying."
    },
    {
      id: "wave2",
      label: "Wave 2",
      window: "Jan 19 to Jan 30",
      note: "Strong companies with slower pipelines, narrower teams, or heavier referral dependence."
    },
    {
      id: "wave3",
      label: "Wave 3",
      window: "Feb 2 onward",
      note: "Selective, location-constrained, lower-volume, or backup options. Apply opportunistically when the right posting appears."
    }
  ],
  companies: [
    {
      id: "roblox",
      name: "Roblox",
      priority: "P0",
      wave: "wave1",
      field: "Gaming, creator economy, marketplaces",
      location: "San Mateo hybrid. Treat relocation as effectively required.",
      why: "Strong match for consumer scale, marketplace systems, and senior backend or platform roles. Interview prep differs from Amazon, so start early.",
      url: "https://careers.roblox.com/jobs"
    },
    {
      id: "cloudflare",
      name: "Cloudflare",
      priority: "P0",
      wave: "wave1",
      field: "Edge infrastructure, developer platform",
      location: "Hybrid hubs including Seattle, SF, NYC, Austin, Denver, and DC.",
      why: "Distributed systems and cloud service experience transfer directly. Senior SWE is a natural next level.",
      url: "https://www.cloudflare.com/careers/jobs/"
    },
    {
      id: "stripe",
      name: "Stripe",
      priority: "P0",
      wave: "wave1",
      field: "Payments infrastructure",
      location: "SF, Seattle, NYC, Chicago, and limited US remote roles.",
      why: "Infrastructure and product backend roles match Amazon scale. Strong compensation and clear senior scope.",
      url: "https://stripe.com/jobs"
    },
    {
      id: "databricks",
      name: "Databricks",
      priority: "P0",
      wave: "wave1",
      field: "Data infrastructure, cloud compute",
      location: "SF, Mountain View, Bellevue, NYC, Austin, and Denver.",
      why: "Senior roles often ask for exactly this profile: distributed systems, cloud services, and about 5 years of experience.",
      url: "https://www.databricks.com/company/careers"
    },
    {
      id: "datadog",
      name: "Datadog",
      priority: "P0",
      wave: "wave1",
      field: "Observability, cloud infrastructure",
      location: "NYC, Boston, and other hubs. Check each posting for remote.",
      why: "High-scale backend systems, Kubernetes, streaming, and storage work map well from AWS experience.",
      url: "https://careers.datadoghq.com/"
    },
    {
      id: "anthropic",
      name: "Anthropic",
      priority: "P0",
      wave: "wave1",
      field: "AI products and infrastructure",
      location: "SF, NYC, and Seattle. Remote flexibility varies by team.",
      why: "Large-scale systems experience is valuable in AI infrastructure and product engineering. Confirm level early because titles can be conservative.",
      url: "https://www.anthropic.com/careers"
    },
    {
      id: "openai",
      name: "OpenAI",
      priority: "P0",
      wave: "wave1",
      field: "AI products and infrastructure",
      location: "SF, NYC, and Seattle. Mostly office-centered.",
      why: "Strong brand and infrastructure demand. Roles can be unlevelled, so ask about scope and compensation before investing deeply.",
      url: "https://openai.com/careers"
    },
    {
      id: "ramp",
      name: "Ramp",
      priority: "P0",
      wave: "wave1",
      field: "Fintech, spend management",
      location: "NYC hybrid plus some US remote roles.",
      why: "Fast-moving backend hiring, ex-big-tech friendly, and senior scope is usually clearer than at the AI labs.",
      url: "https://ramp.com/careers"
    },
    {
      id: "plaid",
      name: "Plaid",
      priority: "P0",
      wave: "wave1",
      field: "Fintech infrastructure",
      location: "SF, NYC, Seattle, and some remote-friendly teams.",
      why: "API reliability, financial data infrastructure, and backend scale align closely with Amazon experience.",
      url: "https://plaid.com/careers"
    },
    {
      id: "figma",
      name: "Figma",
      priority: "P0",
      wave: "wave1",
      field: "Collaboration software, design tools",
      location: "SF, NYC, and Seattle. Some US remote roles.",
      why: "Product engineering plus infrastructure scale. Strong fit if you want more user-facing impact without leaving technical depth.",
      url: "https://www.figma.com/careers/"
    },
    {
      id: "discord",
      name: "Discord",
      priority: "P0",
      wave: "wave1",
      field: "Consumer communication, gaming adjacent",
      location: "SF Bay Area plus some US remote roles. Check each posting.",
      why: "Real-time systems at consumer scale. Senior backend and infrastructure experience transfers well.",
      url: "https://discord.com/careers"
    },
    {
      id: "airbnb",
      name: "Airbnb",
      priority: "P0",
      wave: "wave1",
      field: "Marketplace, consumer travel",
      location: "Historically remote-friendly in the US with office hubs. Verify current policy.",
      why: "Marketplace scale and senior backend scope. Loops can move slowly, so start early.",
      url: "https://careers.airbnb.com/"
    },
    {
      id: "mongodb",
      name: "MongoDB",
      priority: "P1",
      wave: "wave2",
      field: "Databases, cloud platform",
      location: "NYC, Bay Area, Austin, and some remote roles.",
      why: "Database internals and Atlas cloud services are strong distributed-systems matches.",
      url: "https://www.mongodb.com/careers"
    },
    {
      id: "ibm-confluent",
      name: "IBM Confluent",
      priority: "P2",
      wave: "wave2",
      field: "Streaming infrastructure",
      location: "Remote, hybrid, and office roles vary across IBM locations.",
      why: "Kafka cloud service work still fits distributed-systems experience, but IBM integration makes leveling and team quality less predictable.",
      url: "https://www.ibm.com/careers/search?q=confluent"
    },
    {
      id: "snowflake",
      name: "Snowflake",
      priority: "P1",
      wave: "wave2",
      field: "Cloud data platform",
      location: "Bellevue, San Mateo, Boston, and other hubs.",
      why: "Query execution, storage, and cloud platform teams fit a senior systems engineer.",
      url: "https://careers.snowflake.com/"
    },
    {
      id: "github",
      name: "GitHub",
      priority: "P1",
      wave: "wave2",
      field: "Developer tools",
      location: "Many US remote roles, with Microsoft hub variations.",
      why: "Actions, Codespaces, search, and platform infrastructure benefit from Amazon-scale backend experience.",
      url: "https://www.github.careers/careers-home/jobs"
    },
    {
      id: "gitlab",
      name: "GitLab",
      priority: "P1",
      wave: "wave2",
      field: "Developer tools, CI/CD",
      location: "Fully remote in the US for many roles.",
      why: "One of the strongest remote options. Infrastructure and product backend roles fit senior generalists.",
      url: "https://about.gitlab.com/jobs/all-jobs/"
    },
    {
      id: "elastic",
      name: "Elastic",
      priority: "P1",
      wave: "wave2",
      field: "Search, databases, observability",
      location: "Distributed and remote-first for many US roles.",
      why: "Search infrastructure and Elastic Cloud match systems experience. Strong remote flexibility.",
      url: "https://www.elastic.co/about/careers"
    },
    {
      id: "coinbase",
      name: "Coinbase",
      priority: "P1",
      wave: "wave2",
      field: "Crypto, financial infrastructure",
      location: "Remote-first in the US for many roles, with some exceptions.",
      why: "Senior backend roles commonly value high-scale systems and operational rigor.",
      url: "https://www.coinbase.com/careers/positions"
    },
    {
      id: "block",
      name: "Block",
      priority: "P1",
      wave: "wave2",
      field: "Fintech, Square, Cash App",
      location: "Distributed US workforce with role-specific variation.",
      why: "Payments, banking infrastructure, and consumer scale offer several senior backend paths.",
      url: "https://block.xyz/careers"
    },
    {
      id: "uber",
      name: "Uber",
      priority: "P1",
      wave: "wave2",
      field: "Marketplace, logistics, maps",
      location: "SF, Seattle, NYC, Chicago, and other hybrid hubs.",
      why: "Marketplace scale is a direct Amazon-like environment with clean senior leveling.",
      url: "https://www.uber.com/careers"
    },
    {
      id: "doordash",
      name: "DoorDash",
      priority: "P1",
      wave: "wave2",
      field: "Marketplace, logistics",
      location: "SF, Seattle, NYC, and other hubs. Remote is uncommon.",
      why: "High-scale backend, dispatch, marketplace, and infrastructure teams fit senior generalists.",
      url: "https://careers.doordash.com/"
    },
    {
      id: "instacart",
      name: "Instacart",
      priority: "P1",
      wave: "wave2",
      field: "Marketplace, grocery logistics",
      location: "Historically flexible or remote for many US roles. Verify current policy.",
      why: "Marketplace and logistics systems match Amazon operational experience.",
      url: "https://www.instacart.careers/"
    },
    {
      id: "notion",
      name: "Notion",
      priority: "P1",
      wave: "wave2",
      field: "Collaboration software",
      location: "SF and NYC hybrid. Remote is uncommon.",
      why: "Product infrastructure and collaboration systems are a good fit if you want a smaller product company.",
      url: "https://www.notion.com/careers"
    },
    {
      id: "scale-ai",
      name: "Scale AI",
      priority: "P2",
      wave: "wave3",
      field: "AI data infrastructure",
      location: "SF and NYC, mostly office-centered.",
      why: "Infrastructure work can match, but company stability is uncertain after Meta invested and major lab customers pulled work. Treat as opportunistic.",
      url: "https://scale.com/careers"
    },
    {
      id: "netflix",
      name: "Netflix",
      priority: "P1",
      wave: "wave2",
      field: "Streaming, consumer infrastructure",
      location: "Los Gatos, Los Angeles, NYC, and other offices. Remote is uncommon.",
      why: "Senior engineers get wide scope and strong compensation. Fewer roles, so apply only when the match is strong.",
      url: "https://jobs.netflix.com/"
    },
    {
      id: "google",
      name: "Google",
      priority: "P1",
      wave: "wave2",
      field: "Big tech, infrastructure, product",
      location: "US offices across many locations. Remote is limited.",
      why: "Clean level mapping and strong infrastructure teams. Use referrals and choose applications carefully because repeat applications are limited.",
      url: "https://careers.google.com/"
    },
    {
      id: "meta",
      name: "Meta",
      priority: "P1",
      wave: "wave2",
      field: "Big tech, social, infrastructure",
      location: "Seattle, Bay Area, NYC, and other hubs.",
      why: "E5 is a direct next-level target. Referral-driven applications are much stronger than cold applications.",
      url: "https://www.metacareers.com/"
    },
    {
      id: "microsoft",
      name: "Microsoft",
      priority: "P1",
      wave: "wave2",
      field: "Big tech, cloud, developer tools",
      location: "Redmond, Bay Area, NYC, Atlanta, and some remote roles.",
      why: "Azure, GitHub-adjacent teams, and developer platforms are natural peer-cloud moves from Amazon.",
      url: "https://careers.microsoft.com/"
    },
    {
      id: "nvidia",
      name: "NVIDIA",
      priority: "P1",
      wave: "wave2",
      field: "AI infrastructure, systems, GPUs",
      location: "Santa Clara, Seattle, Austin, and other hubs.",
      why: "Strong systems engineering demand. Best if you want lower-level infrastructure or AI platform work.",
      url: "https://www.nvidia.com/en-us/about-nvidia/careers/"
    },
    {
      id: "cockroach-labs",
      name: "Cockroach Labs",
      priority: "P2",
      wave: "wave3",
      field: "Distributed SQL databases",
      location: "NYC hybrid and some remote roles.",
      why: "Deep database work and distributed systems. Smaller hiring volume than the larger infrastructure companies.",
      url: "https://www.cockroachlabs.com/careers/"
    },
    {
      id: "fastly",
      name: "Fastly",
      priority: "P2",
      wave: "wave3",
      field: "Edge compute, CDN",
      location: "Historically remote-friendly in the US. Verify current policy.",
      why: "Adjacent to Cloudflare with a smaller engineering organization and less certain hiring volume.",
      url: "https://www.fastly.com/about/careers"
    },
    {
      id: "temporal",
      name: "Temporal",
      priority: "P2",
      wave: "wave3",
      field: "Workflow infrastructure",
      location: "Seattle area and remote-friendly roles. Verify per posting.",
      why: "Distributed systems developer infrastructure with high ownership. Good opportunistic startup target.",
      url: "https://temporal.io/careers"
    },
    {
      id: "servicenow",
      name: "ServiceNow",
      priority: "P2",
      wave: "wave3",
      field: "Enterprise platform, cloud",
      location: "Santa Clara, Seattle, San Diego, and other hubs.",
      why: "High hiring volume and stable senior backend work. Use as a strong backup if faster pipelines stall.",
      url: "https://careers.servicenow.com/"
    },
    {
      id: "red-hat",
      name: "Red Hat",
      priority: "P2",
      wave: "wave3",
      field: "Kubernetes, open-source infrastructure",
      location: "Many remote and hybrid US roles.",
      why: "OpenShift and platform engineering fit cloud experience. Compensation is usually lower than top-tier targets.",
      url: "https://www.redhat.com/en/jobs"
    },
    {
      id: "palantir",
      name: "Palantir",
      priority: "P2",
      wave: "wave2",
      field: "Data platforms, government and enterprise",
      location: "NYC, DC, Denver, Palo Alto, and other offices.",
      why: "Senior roles often fit 4 to 6 years of experience. Apply only if forward-deployed and defense-adjacent work interests you.",
      url: "https://www.palantir.com/careers"
    },
    {
      id: "watershed",
      name: "Watershed",
      priority: "P2",
      wave: "wave2",
      field: "Climate software",
      location: "SF and NYC, mostly office-centered.",
      why: "Small high-quality engineering team that often values big-tech alumni. Lower application volume but strong fit.",
      url: "https://watershed.com/careers"
    },
    {
      id: "mercury",
      name: "Mercury",
      priority: "P2",
      wave: "wave2",
      field: "Business banking",
      location: "Remote-first in the US for many roles.",
      why: "Strong fintech product and backend work. Smaller pipeline, so apply only to strong matches.",
      url: "https://mercury.com/jobs"
    },
    {
      id: "brex",
      name: "Brex",
      priority: "P2",
      wave: "wave2",
      field: "Fintech, spend management",
      location: "SF, NYC, and distributed roles. Verify per posting.",
      why: "Senior backend fintech work. Hiring volume and remote policy vary more than Ramp.",
      url: "https://www.brex.com/careers"
    },
    {
      id: "xai",
      name: "xAI",
      priority: "P2",
      wave: "wave2",
      field: "AI infrastructure and products",
      location: "Bay Area centered. Remote is unlikely for most roles.",
      why: "Heavy infrastructure demand and strong compensation. Expect extreme intensity and office-centered work; this is a personal-fit call, not only a leveling question.",
      url: "https://x.ai/careers"
    },
    {
      id: "anysphere",
      name: "Cursor / Anysphere",
      priority: "P2",
      wave: "wave3",
      field: "AI developer tools",
      location: "Small team. Check each posting for location.",
      why: "Very selective high-upside application. Treat as a reach, not a core pipeline item.",
      url: "https://cursor.com/careers"
    },
    {
      id: "duolingo",
      name: "Duolingo",
      priority: "P2",
      wave: "wave2",
      field: "Consumer education",
      location: "Pittsburgh, Detroit, NYC, and other offices. Limited remote.",
      why: "Strong product engineering brand. Lower priority because the engineering organization and senior hiring volume are smaller.",
      url: "https://careers.duolingo.com/"
    },
    {
      id: "faire",
      name: "Faire",
      priority: "P2",
      wave: "wave3",
      field: "Wholesale marketplace",
      location: "SF, NYC, and Kitchener hybrid.",
      why: "Marketplace engineering fit with a smaller pipeline. Useful backup in the second month.",
      url: "https://www.faire.com/careers"
    },
    {
      id: "epic-games",
      name: "Epic Games",
      priority: "P2",
      wave: "wave3",
      field: "Games, Unreal Engine, marketplace",
      location: "Cary and other offices. Mostly hybrid.",
      why: "Strong gaming option for engine, store, or platform interests.",
      url: "https://www.epicgames.com/site/en-US/careers/jobs"
    },
    {
      id: "riot-games",
      name: "Riot Games",
      priority: "P2",
      wave: "wave3",
      field: "Games, live services",
      location: "Los Angeles, Seattle, and other offices. Mostly hybrid.",
      why: "Senior backend and platform work in live games. Lower priority because gaming hiring volume is narrower.",
      url: "https://www.riotgames.com/en/work-with-us/jobs"
    },
    {
      id: "pinterest",
      name: "Pinterest",
      priority: "P2",
      wave: "wave3",
      field: "Consumer discovery, ads",
      location: "Historically flexible in the US. Verify current PinFlex policy.",
      why: "Consumer scale and backend infrastructure. Reasonable backup if remote flexibility matters.",
      url: "https://www.pinterestcareers.com/"
    },
    {
      id: "apple",
      name: "Apple",
      priority: "P2",
      wave: "wave3",
      field: "Big tech, consumer systems, services",
      location: "Cupertino, Seattle, Austin, and other offices. Remote is limited.",
      why: "Strong teams but slower and more opaque hiring. Use referrals and apply only to precise matches.",
      url: "https://jobs.apple.com/"
    },
    {
      id: "atlassian",
      name: "Atlassian",
      priority: "P1",
      wave: "wave2",
      field: "Collaboration software, cloud platform",
      location: "Remote-first in the US for many roles, with hub exceptions.",
      why: "Large senior hiring pipeline, clear distributed-work culture, and cloud platform teams that map well from Amazon.",
      url: "https://www.atlassian.com/company/careers/all-jobs"
    },
    {
      id: "tiktok",
      name: "TikTok / ByteDance",
      priority: "P1",
      wave: "wave2",
      field: "Consumer video, infrastructure, trust and safety",
      location: "Seattle, San Jose, LA, NYC, and other US offices.",
      why: "High senior SWE volume and strong compensation. Check team, privacy constraints, and office expectations carefully.",
      url: "https://careers.tiktok.com/"
    },
    {
      id: "linkedin",
      name: "LinkedIn",
      priority: "P1",
      wave: "wave2",
      field: "Professional network, feed, ads, infrastructure",
      location: "Bay Area, Seattle, NYC, and many hybrid or remote-friendly roles.",
      why: "Large product and infrastructure surface with cleaner senior leveling than many startups.",
      url: "https://careers.linkedin.com/"
    },
    {
      id: "anduril",
      name: "Anduril",
      priority: "P1",
      wave: "wave2",
      field: "Defense technology, autonomy, infrastructure",
      location: "Costa Mesa, Seattle, Boston, DC, and other US sites.",
      why: "Aggressive senior software hiring and strong compensation. Apply only if defense work is acceptable to you.",
      url: "https://www.anduril.com/careers"
    },
    {
      id: "robinhood",
      name: "Robinhood",
      priority: "P1",
      wave: "wave2",
      field: "Fintech, brokerage infrastructure",
      location: "Menlo Park, NYC, Seattle, and other offices. Mostly office-centered.",
      why: "Heavy product and backend hiring with strong compensation. Amazon-scale operational discipline transfers well.",
      url: "https://careers.robinhood.com/"
    },
    {
      id: "shopify",
      name: "Shopify",
      priority: "P2",
      wave: "wave2",
      field: "Commerce platform",
      location: "Remote-first in the US for many roles.",
      why: "Strong product and infrastructure brand. Lower priority because leveling and interview scope can vary widely by team.",
      url: "https://www.shopify.com/careers"
    },
    {
      id: "affirm",
      name: "Affirm",
      priority: "P2",
      wave: "wave2",
      field: "Fintech, consumer credit",
      location: "Remote-first in the US for many roles, with hub exceptions.",
      why: "Backend fintech roles fit payments and risk-system experience. Useful second-wave application.",
      url: "https://www.affirm.com/careers"
    },
    {
      id: "oracle-oci",
      name: "Oracle OCI",
      priority: "P2",
      wave: "wave2",
      field: "Cloud infrastructure",
      location: "Seattle, Bay Area, Austin, and other US offices. Some remote roles.",
      why: "High-volume cloud hiring for AI datacenter growth. Compensation can be competitive, but team quality varies more than at top targets.",
      url: "https://www.oracle.com/careers/"
    }
  ]
};
