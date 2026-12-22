D(DOMAIN, REGISTRAR, DnsProvider(PROVIDER),

  // Include OSM standard CAA records
  OSM_CAA,

  // Let the main domain handle the email

  MX("@", 10, "a.mx.openstreetmap.org."),

  // Delegate SPF policy to the main domain

  SPF_BUILDER({
    label: "@",
    parts: [
      "v=spf1",
      "include:openstreetmap.org",      // main openstreetmap.org spf record
      "-all"
    ]
  }),

  // Delegate MTA-STS policy to the main domain

  CNAME("_mta-sts", "_mta-sts.openstreetmap.org."),

  // Main web site

  ALIAS("@", "www.openstreetmap.org."),
  CNAME("www", "www.openstreetmap.org."),
  CNAME("api", "api.openstreetmap.org."),

  // Aerial imagery sites

  osm_web_service("aerial", "lockheed", { h3: true }),
  osm_web_service("a.aerial", "lockheed", { h3: true }),
  osm_web_service("b.aerial", "lockheed", { h3: true }),
  osm_web_service("c.aerial", "lockheed", { h3: true }),

  osm_web_service("coct.aerial", "lockheed", { h3: true }),
  osm_web_service("a.coct.aerial", "lockheed", { h3: true }),
  osm_web_service("b.coct.aerial", "lockheed", { h3: true }),
  osm_web_service("c.coct.aerial", "lockheed", { h3: true }),

  osm_web_service("topo", "lockheed", { h3: true }),
  osm_web_service("a.topo", "lockheed", { h3: true }),
  osm_web_service("b.topo", "lockheed", { h3: true }),
  osm_web_service("c.topo", "lockheed", { h3: true }),

  osm_web_service("namibia-topo", "lockheed", { h3: true }),
  osm_web_service("a.namibia-topo", "lockheed", { h3: true }),
  osm_web_service("b.namibia-topo", "lockheed", { h3: true }),
  osm_web_service("c.namibia-topo", "lockheed", { h3: true }),

  osm_web_service("eswatini-topo", "lockheed", { h3: true }),
  osm_web_service("a.eswatini-topo", "lockheed", { h3: true }),
  osm_web_service("b.eswatini-topo", "lockheed", { h3: true }),
  osm_web_service("c.eswatini-topo", "lockheed", { h3: true }),

  osm_web_service("zimbabwe-topo", "lockheed", { h3: true }),
  osm_web_service("a.zimbabwe-topo", "lockheed", { h3: true }),
  osm_web_service("b.zimbabwe-topo", "lockheed", { h3: true }),
  osm_web_service("c.zimbabwe-topo", "lockheed", { h3: true }),

  osm_web_service("malawi-topo", "lockheed", { h3: true }),
  osm_web_service("a.malawi-topo", "lockheed", { h3: true }),
  osm_web_service("b.malawi-topo", "lockheed", { h3: true }),
  osm_web_service("c.malawi-topo", "lockheed", { h3: true }),

  osm_web_service("zambia-topo", "lockheed", { h3: true }),
  osm_web_service("a.zambia-topo", "lockheed", { h3: true }),
  osm_web_service("b.zambia-topo", "lockheed", { h3: true }),
  osm_web_service("c.zambia-topo", "lockheed", { h3: true }),

  osm_web_service("botswana-topo", "lockheed", { h3: true }),
  osm_web_service("a.botswana-topo", "lockheed", { h3: true }),
  osm_web_service("b.botswana-topo", "lockheed", { h3: true }),
  osm_web_service("c.botswana-topo", "lockheed", { h3: true }),

  osm_web_service("lesotho-topo", "lockheed", { h3: true }),
  osm_web_service("a.lesotho-topo", "lockheed", { h3: true }),
  osm_web_service("b.lesotho-topo", "lockheed", { h3: true }),
  osm_web_service("c.lesotho-topo", "lockheed", { h3: true }),
);