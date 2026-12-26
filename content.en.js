(function () {
  "use strict";

  const source = window.portfolioContent;
  if (!source) {
    throw new Error("Japanese portfolio content must load before English content.");
  }

  function mergeItems(items, translations) {
    return items.map(function (item, index) {
      if (!translations[index]) {
        throw new Error("Missing English translation at index " + index + ".");
      }
      return Object.assign({}, item, translations[index]);
    });
  }

  const featuredProjects = mergeItems(source.featuredProjects, [
    {
      title: "UMEDA FLOW | A 3D game set north of Osaka Station",
      label: "Prototype",
      image: { src: "images/umeda.svg", alt: "UMEDA FLOW game screen: pedestrians heading toward the grand staircase, with wayfinding signs" },
      summary: "Crowd movement means different things at a morning queue and during an evening walk. This prototype turns the area north of Osaka Station into a game where objectives change by time of day.",
      caseStudy: mergeItems(source.featuredProjects[0].caseStudy, [
        {
          label: "Problem framing",
          text: "Rather than only observing pedestrian flow, the prototype lets players change the placement of signs, benches, and guidance lights, then experience how their choices affect movement and in-game congestion."
        },
        {
          label: "Design and implementation",
          text: "FlowRun manages stage state, routes, and available interventions. PlazaCrowd updates pedestrians and congestion at each node, while TimeController changes lighting and walking conditions for morning, noon, evening, and night."
        },
        {
          label: "Role and production",
          text: "Collaboration logs show Codex contributing to the Unity setup, input, movement, lighting, scene generation, and checks. The records do not establish the author's share of code, so this is presented as an AI-assisted prototype rather than a solo implementation."
        },
        {
          label: "What has been checked",
          text: "Automated Unity input records cover four missions. In the morning scenario, the simulated queue fell from eight to three after a sign was placed. This five-person reduction earns three stars under that mission's provisional rule."
        },
        {
          label: "Scoring and limitations",
          text: "The provisional rules award two stars for a four-person morning reduction and three for five or more. At noon, the comparison uses a 30-second count against twice the pre-placement 15-second count, with thresholds of eight and fourteen additional people. Evening checks placement mistakes; night checks walking distance including stairs. These are game rules, not evidence about real pedestrian behavior. No first-time-player user test has been conducted."
        },
        {
          label: "Design choices",
          text: "Each time of day changes what goes wrong: a morning queue at the stairs, midday lingering by the water, evening placement decisions, and moving through darkness at night. The same place serves different purposes at different hours. Players can change placements and retry immediately, comparing outcomes themselves rather than being told the answer."
        },
        {
          label: "My role",
          text: "I set the concept, the objectives and scoring for each time of day, playtested builds, and directed improvements. Implementation used AI assistance, with automated checks recorded for clearing missions, scoring, and save restoration. I judge the work by whether players understand why a placement matters, not by feature count, and a redesign is in progress on that basis."
        },
        {
          label: "Reflection",
          text: "More features did not make it fun when the player only pressed buttons where told. The redesign centers on players changing the layout themselves and watching routes and staying places change. Testing with first-time players is next."
        },
        {
          label: "Limitations",
          text: "Counts are in-game values. They do not demonstrate measured local pedestrian flows or the real-world effect of installing signs or benches. Fine details of the city model and hands-on playability have not been validated."
        }
      ]),
      details: mergeItems(source.featuredProjects[0].details, [
        {
          label: "Objectives by time of day",
          text: "The game scores morning queue reduction, noon throughput, evening placement, and post-lighting distance at night. Players can change placements and try again."
        },
        {
          label: "Validation scope",
          text: "Pedestrian counts, routes, and completion conditions are provisional game settings. The 3D space is not a survey-grade model, and the simulated effects of interventions are not measured results."
        }
      ]),
      technologies: ["Unity", "C#", "PLATEAU"]
    },
    {
      title: "How does a new commercial facility affect nearby footfall?",
      label: "Data analysis",
      image: { src: "images/mobility.svg", alt: "Footfall prediction validation chart showing RMSLE reduced by about 1.8%" },
      summary: "Using the third MLIT Geospatial Information Data Challenge, this project predicts average visitor counts for the three months after a facility opens from pre-opening footfall and facility attributes. The target covers the facility's 500 m grid cell and its eight neighboring cells.",
      caseStudy: mergeItems(source.featuredProjects[1].caseStudy, [
        {
          label: "Question and data",
          text: "The task is to predict visitor counts in the central and eight neighboring grid cells after a facility opens, using pre-opening footfall, industry, location, and related attributes. The target is the post-opening average, with spatial relationships and day type also considered."
        },
        {
          label: "Feature design",
          text: "Features include log-transformed pre-opening footfall, event-level differences between the center and its neighbors, neighborhood variation, weekday/weekend gaps, and opening-month seasonality. A separate experiment projected station coordinates and aggregated nearby station distances and passenger counts."
        },
        {
          label: "Models and comparison",
          text: "The experiments compare a LightGBM baseline with alternatives such as ridge regression tailored to the central cell. Event-level five-fold splits keep records from the same event out of both training and validation."
        },
        {
          label: "How to read the results",
          text: "On the fixed seed-42 split, RMSLE was 0.225404 for the baseline and 0.221376 for the revised candidate; event-average error decreased for 376 of 658 cases. Across seeds 42, 101, 202, and 303, the mean was 0.225227 for the baseline and 0.221153 for the candidate, with a lower aggregate score in all four splits. These are exploratory comparisons on the same released dataset."
        },
        {
          label: "Design choices",
          text: "Error patterns differed between the central grid cell and its neighbors, so the center received its own model. Evaluation splits by event so the same facility never appears in both training and evaluation. Pseudo-anonymization and region-based splits were also tested; changes that did not improve results consistently were not adopted."
        },
        {
          label: "My role",
          text: "I designed the features, compared models, chose the splitting method, and documented what the results do and do not prove. A better number alone was never treated as sufficient evidence."
        },
        {
          label: "Reflection",
          text: "How data is split shapes how results should be read. Next time I will fix the training/evaluation boundary, including early-stopping data, before running experiments."
        },
        {
          label: "Reproducibility and attribution",
          text: "The original 0.221376 candidate was reproduced locally, but that reproduction also used the outer evaluation fold for LightGBM early stopping, which may make the score optimistic. Follow-up inner-split experiments did not meet the adoption criteria for additional changes, so the candidate was retained. There is no independent-data evaluation or official score, and the candidate CSV was not submitted. Available records do not establish individual implementation ownership."
        }
      ]),
      details: mergeItems(source.featuredProjects[1].details, [
        {
          label: "Modeling approach",
          text: "The initial model had larger errors for the central cell than for neighboring cells, so a separate regression model was added to capture interactions between the central cell, industry, day type, and pre-opening footfall."
        },
        {
          label: "Results and scope",
          text: "The recorded RMSLE of 0.221376 is from a fixed seed-42 split. Local records show agreement between OOF predictions and a candidate submission file, but the outer fold was also used for early stopping. The four-seed comparison reuses the same released dataset; it is not an independent evaluation or official competition score. The candidate CSV was not submitted."
        }
      ]),
      technologies: ["Python", "pandas", "NumPy", "LightGBM", "pyproj", "SciPy", "Shapely", "Ridge regression"]
    },
    {
      title: "Food poisoning prevention video | Planning and direction",
      label: "Video production / Director",
      image: { src: "images/sakai.svg", alt: "Campylo-kun, the character from the food-poisoning prevention video" },
      summary: "Planned a video to communicate prevention of Campylobacter food poisoning to younger audiences.",
      caseStudy: mergeItems(source.featuredProjects[2].caseStudy, [
        {
          label: "Communication design",
          text: "Instead of presenting prevention advice as a list, the information was organized into a script and a sequence designed for a younger audience."
        },
        {
          label: "Production coordination",
          text: "Responsibilities included location-permit applications, schedule management, editing guidance, and delivery management, connecting stakeholders and production stages from planning through delivery."
        },
        {
          label: "Design choices",
          text: "The health center needed accurate hygiene information; the student crew wanted younger viewers to watch to the end. I listened to both sides and aligned them on one goal: making preventive behavior easy to understand. Familiar situations, a barbecue and a home party, lead into the warnings. Every revision was recorded with the seconds changed and the reason, so reviewers could check each fix."
        },
        {
          label: "My role",
          text: "As director, I handled the structure, location-permit applications, production schedule, editing guidance, and delivery. Responses to the health center's content checks covered symptom descriptions, hand-washing depictions, and material sources, all documented in writing."
        },
        {
          label: "Reflection",
          text: "Accuracy and watchability are not a trade-off when both sides share one goal. Next time I want a design that can measure whether behavior changed after viewing."
        },
        {
          label: "Evidence and scope",
          text: "This entry describes the planning and direction work that can be confirmed. No view counts, impact measurements, or public video link were supplied, so none are claimed."
        }
      ]),
      details: mergeItems(source.featuredProjects[2].details, [
        {
          label: "Responsibilities",
          text: "Developed the script structure, applied for filming permissions, managed production, guided editing, and coordinated delivery."
        }
      ]),
      technologies: ["Video production", "Direction"]
    },
    {
      title: "Camp operations for up to 55 participants | One source of information",
      label: "Event operations and tool design / Lead organizer",
      summary: "Updating participant itineraries and organizer spreadsheets separately can create conflicting times and headcounts. This project designs a 15-sheet management tool around a single source of information.",
      caseStudy: mergeItems(source.featuredProjects[3].caseStudy, [
        {
          label: "Operational problem",
          text: "Designed around overnight camps of roughly 25–35 people, the system aims to prevent missed updates when rosters, payments, room assignments, schedules, and emergency guidance are split across documents. Up to 55 participants is a design target, not a confirmed event size."
        },
        {
          label: "Information design",
          text: "A central master record organizes the information needed for participant-facing guidance and organizer checklists. Colors distinguish input, automatic calculations, headings, warnings, and completion states to support checks on the day."
        },
        {
          label: "Operational evidence",
          text: "The 15-sheet structure and 55-person capacity describe the design. There is no evidence that 55 people used it, that it shortened operations, or that it prevented incidents, so no such outcomes are claimed."
        },
        {
          label: "How it differs from the browser prototype",
          text: "The JavaScript shown here is a separately reviewed HTML prototype that saves to LocalStorage. It is not the 15-sheet management tool and does not demonstrate a live Google Sheets or Apps Script integration."
        }
      ]),
      details: mergeItems(source.featuredProjects[3].details, [
        {
          label: "Design considerations",
          text: "The design considers both the itinerary participants view on their phones and the organizer's checks for room capacity and schedule conflicts."
        }
      ]),
      technologies: ["Google Sheets", "HTML", "Tailwind CSS", "JavaScript", "Operations design"]
    },
    {
      title: "TRIP QUEST | A public demo connecting trip planning and discovery",
      label: "Single-file HTML / Original reviewed; public demo is a separate implementation",
      summary: "The original single-file HTML was reviewed for its itinerary, rain alternatives, budget, discovery missions, and print-ready guide. The public link is a separate demo rebuilt from the feature description, not the original file containing personal trip details.",
      caseStudy: mergeItems(source.featuredProjects[4].caseStudy, [
        {
          label: "Features confirmed in the original",
          text: "The original includes a 14-space progress board, discovery and event cards, mission cards, itinerary and rain alternatives, souvenir budgeting, photo and activity logs, and A4 magazine-style printing. It also contains trip and camp presets."
        },
        {
          label: "Implementation and storage",
          text: "The original is a single HTML file with embedded JavaScript. It serializes state as JSON in LocalStorage and references external CDNs for some styles and fonts."
        },
        {
          label: "Why the original is not public",
          text: "The original includes dated trip and camp itinerary presets and builds HTML strings from input values. Until personal data is removed and dynamic rendering is reviewed for safety, the original is not published; a separate demo is used instead. The public demo is not the original file."
        },
        {
          label: "Public demo",
          text: "The public version supports adding and editing itinerary items, rain alternatives, budgets and prioritized souvenirs, a discovery board, and A4 printing. Its initial content is sample data for interaction checks. Entries are stored in that browser's LocalStorage and are not sent to an external API or server."
        }
      ]),
      technologies: ["HTML", "CSS", "JavaScript", "LocalStorage", "Print layout"]
    },
    {
      title: "Osaka Station Area Autumn Festival | Fictional booking and operations demo",
      label: "Full-stack web / Fictional event prototype",
      summary: "A demo for exploring six venues and trying time-slot bookings, lookup, cancellation, and check-in. It is not information about a real event or a ticketing service.",
      caseStudy: mergeItems(source.featuredProjects[5].caseStudy, [
        {
          label: "Experience and architecture",
          text: "A React interface combines a Three.js station-area scene with MySQL data accessed through tRPC procedures on Express. Venue status, time-slot inventory, booking lookup, cancellation, and check-in are presented as one flow."
        },
        {
          label: "Data consistency",
          text: "Zod validates dates, party sizes, and booking numbers at the server boundary. Booking locks the selected slot, checks availability, and updates inventory and the order in a database transaction. Reusing the same request key also avoids duplicate orders."
        },
        {
          label: "Authentication, personal data, and payments",
          text: "The demo's admin screens and update procedures do not require login. It warns users not to enter real names or contact details and does not process payments, refunds, or email. Production use would require administrator authentication, authorization boundaries, privacy controls, and payment design; this is not ready to operate as a public booking service."
        },
        {
          label: "Validation and attribution",
          text: "The project README lists type-check, test, and build commands, but their results have not been verified from this portfolio. Production records do not establish individual or AI implementation ownership, so neither validation status nor personal contribution is inferred here."
        }
      ]),
      details: mergeItems(source.featuredProjects[5].details, [
        {
          label: "Public demo scope",
          text: "Booking numbers and QR-like graphics are demonstrations. There is no real QR scanning, booking for a real event, or movement of money. No public demo or source URL has been registered."
        }
      ]),
      technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Three.js", "Express", "tRPC", "Drizzle ORM", "MySQL"]
    }
  ]);

  const codeSamples = mergeItems(source.codeSamples, [
    {
      title: "Create plaza steps from coordinates",
      project: "UMEDA FLOW",
      source: "UnityProject/Assets/Scripts/PlazaCrowd.cs",
      technologies: ["Unity", "C#"],
      note: "Converts in-game coordinates to virtual elevation; it does not reproduce a site survey. Collaboration records show Codex assisted with the initial UMEDA FLOW setup and core code.",
      readingGuide: [
        "Input is a 2D in-game position (x, z).",
        "Within the defined bounds, height is calculated in 0.75 m steps and capped at seven levels.",
        "Outside the bounds, height is zero, allowing the plaza and stepped area to share one coordinate system."
      ]
    },
    {
      title: "Manage placement, time, and congestion as game state",
      project: "UMEDA FLOW",
      source: "UnityProject/Assets/Scripts/FlowRun.cs",
      technologies: ["Unity", "C#", "State management", "Game logic"],
      note: "Game logic checks placement limits, tool types, time-of-day changes, arrival order, time limits, and congestion. It is not a model of real-world traffic.",
      readingGuide: [
        "Switch and Place validate the active run, remaining uses, and target before changing state.",
        "Tick detects arrival and scores the final destination using congestion and elapsed time.",
        "The code separates game-state transitions from rendering and input."
      ]
    },
    {
      title: "Update pedestrian movement from time of day and placed interventions",
      project: "UMEDA FLOW",
      source: "UnityProject/Assets/Scripts/PlazaCrowd.cs",
      technologies: ["Unity", "C#", "Simulation", "State-based movement"],
      note: "This section generates pedestrians per node and updates movement using time-of-day density, walking speed, and placed interventions. Counts and routes are game parameters, not measured or calibrated traffic data.",
      readingGuide: [
        "Demand and time-of-day density determine the count, capped at each node's limit.",
        "Placed interventions and node types shift pedestrian positions.",
        "Pedestrians within a radius around each node contribute to a congestion count used by another check."
      ]
    },
    {
      title: "Use proximity to stations as a footfall prediction feature",
      project: "Commercial facility visitor prediction",
      source: "src/codex_s12.py",
      technologies: ["Python", "pandas", "NumPy", "pyproj", "SciPy", "Shapely"],
      note: "An experiment that projects station coordinates and derives features from nearby station distance and passenger counts. The reported prediction is from a selected fixed split, not an official score.",
      readingGuide: [
        "Projects longitude and latitude to a region-appropriate UTM coordinate system before measuring distance.",
        "Uses cKDTree to find nearby stations for each 500 m grid cell and retrieves distance and passenger counts.",
        "Assertions check row counts, uniqueness, and finite values after data preparation."
      ]
    },
    {
      title: "Build and compare features for the central grid cell",
      project: "Commercial facility visitor prediction",
      source: "src/codex_repeat.py",
      technologies: ["Python", "pandas", "NumPy", "Ridge regression", "Cross-validation"],
      note: "Feature design explored to reduce error for the central cell. It is one candidate among repeated experiments, not the best approach in every experiment.",
      readingGuide: [
        "Adds industry, holiday, and interaction features to model relationships specific to the central cell.",
        "Uses piecewise terms for low pre-opening footfall and fills missing aggregates.",
        "Passes the features to ridge regression and five-fold evaluation for comparison with a baseline."
      ]
    },
    {
      title: "Evaluate predictions with five event-level folds",
      project: "Commercial facility visitor prediction",
      source: "src/codex_repeat.py",
      technologies: ["Python", "LightGBM", "Cross-validation", "Out-of-fold predictions"],
      note: "An excerpt of the training loop that creates out-of-fold validation predictions and test predictions. Results are recorded separately and were not rerun here.",
      readingGuide: [
        "Selects each event_id fold with f.eq(k), training on the remaining events.",
        "Stores validation-fold and test predictions separately, then averages five test models.",
        "Early stopping ends training when the validation score stops improving."
      ]
    },
    {
      title: "Save input state in the browser",
      project: "Camp Organizer OS browser prototype",
      source: "Organizer OS (JavaScript in the HTML prototype)",
      technologies: ["HTML", "Tailwind CSS", "JavaScript", "LocalStorage"],
      note: "This save routine comes from the Organizer OS HTML prototype. It is not the 15-sheet management tool and does not demonstrate Google Sheets integration.",
      readingGuide: [
        "Serializes the state object as JSON and writes it to browser LocalStorage.",
        "Catches save failures such as storage quota errors and logs a warning.",
        "The prototype stores data only in that browser; it does not sync across devices or users."
      ]
    },
    {
      title: "Update recommendation weights from feedback",
      project: "Go Now!",
      source: "Go Now! ML Edition (JavaScript in the HTML prototype)",
      technologies: ["HTML", "Tailwind CSS", "JavaScript", "LocalStorage", "Online-learning prototype"],
      note: "Prototype code that updates recommendation weights using feedback in the demo. It has not been evaluated on real user behavior.",
      readingGuide: [
        "Calculates error from the difference between the feedback label and recommendation probability.",
        "Updates feature weights within 0.1–3.0; regularization keeps them from drifting too far from the initial value of 1.0.",
        "The update rule is for an educational UX demo, not a production model trained on real data."
      ]
    },
    {
      title: "Restore itinerary state saved in the browser",
      project: "TRIP QUEST (excerpt from local original)",
      source: "Local TRIP QUEST HTML source",
      technologies: ["JavaScript", "JSON", "LocalStorage"],
      note: "A save routine verified in the original file. The original, including itinerary presets and user entries, is not published. Corrupted saved data returns to the initial state; a recovery notice remains a possible improvement.",
      readingGuide: [
        "Reads saved state from LocalStorage and parses it as JSON.",
        "Falls back to the initial preset when there is no saved value, expected data is missing, or parsing fails.",
        "Storage-quota exceptions are surfaced in the interface; application state is not sent to a server."
      ]
    },
    {
      title: "Wrap booking operations in a transaction",
      project: "Osaka Station Area Autumn Festival",
      source: "server/festival-store.ts",
      technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Three.js", "Express", "tRPC", "Drizzle ORM", "MySQL"],
      note: "Database code from a fictional-event web demo, not a real ticketing or payment service.",
      readingGuide: [
        "Locks a time slot, checks availability, and updates inventory and the order in one transaction.",
        "Rolls back on failure and always releases the connection in finally.",
        "The project README states that production authentication, personal-data protection, and payments are not implemented."
      ]
    },
    {
      title: "Validate booking requests at the server boundary",
      project: "Osaka Station Area Autumn Festival",
      source: "server/festival-router.ts",
      technologies: ["TypeScript", "Zod", "tRPC", "Input validation"],
      note: "Type and range checks before a booking request is accepted by the server. This fictional demo's input validation is not a substitute for user authentication.",
      readingGuide: [
        "Requires integer counts and limits each category to 0–10.",
        "Adds a separate check that the total party size is between 1 and 10.",
        "Rejects invalid values at the API boundary instead of relying on frontend controls."
      ]
    }
  ]);

  const research = Object.assign({}, source.research, {
    title: "How many people pass through Chayamachi's streets in 15 minutes?",
    label: "Chayamachi, Osaka / Research plan v1 / Before site visit and field measurements",
    summary: "The question is whether a pedestrian model calibrated on one street can predict directional 15-minute counts on streets not used for calibration. The plan is to set parameters at P-04, freeze predictions, then compare them with observations at P-05 and P-08. No field accuracy or real-world effect has been established.",
    details: mergeItems(source.research.details, [
      {
        label: "Research question and hypothesis",
        text: "Test whether the proposed pedestrian model achieves lower mean absolute error (MAE) than both a background-flow-only prediction and a shortest-route-on-return prediction. Report the locations and directions that improve, and record null or negative results under the same conditions."
      },
      {
        label: "Separate calibration from evaluation",
        text: "The plan counts people crossing a line in each direction during 15-minute intervals, using intervals where two observers agree. P-04 is reserved for pilot observation and calibration; P-05 and P-08 are evaluation-only, with their counts kept closed until settings and predictions are frozen. The initial schedule proposes two sunny weekend days, three sites, and seven time periods (42 site-periods and 84 directional counts). This survey has not been conducted, and staffing and travel feasibility are unconfirmed."
      },
      {
        label: "Model and time alignment",
        text: "An agent model treats roads as directed links and represents route choice using store type, street width, distance to destinations, and congestion. It compares background-only flow, shortest-route returns, and the proposed model. Three five-minute simulation intervals are aggregated to each 15-minute observation; missing inputs or direction mismatches stop the comparison rather than being filled with zero."
      },
      {
        label: "Evaluation metrics",
        text: "The primary metric is equally weighted MAE per directional 15-minute interval (people/15 min). RMSE diagnoses large errors and bias shows over- or under-prediction. Zero-count intervals remain in the data; missing planned intervals and observer disagreement are recorded separately. No acceptable error or practical improvement threshold has been set."
      },
      {
        label: "Evidence and limitations so far",
        text: "The Chayamachi plan is version 1, dated December 15, 2026, and precedes site reconnaissance and field measurement. Audit notes confirm that the related Umeda–Nakazakicho simulator can regenerate seed-42 synthetic data. A small synthetic fixture also exercised the comparison procedure, but neither represents real roads, counts, or visitor behavior. The mapping of P-04, P-05, and P-08 to road segments is still unconfirmed."
      },
      {
        label: "Next validation steps",
        text: "First visit candidate locations, match the map to directed road links, pilot inter-observer counts, and verify independent sources for background flow and boundary inflows. Then freeze calibration settings and the acceptable-error rule, and freeze code and predictions before opening P-05 and P-08 observations. No field predictions or improvement rates are reported yet."
      },
      {
        label: "Technical stack",
        text: "The research project's dependency list includes Python, NumPy, pandas, SciPy, GeoPandas, Shapely, OSMnx, NetworkX, scikit-learn, Optuna, PyYAML, matplotlib, and pytest. This describes the prototype simulator and comparison CLI environment; it does not mean every package has been used in field research."
      },
      {
        label: "Related Phase 0 specification: MicroFlow 15m",
        text: "A downloaded specification describes a separate proposal for an approximately 800 m square area between Umeda and Nakazakicho, limited to surface pedestrian links. It combines 15-minute screen-line counts with a three-state roaming/staying/returning model, alley attractiveness, barriers such as rivers and railways, and MAE/MAPE comparisons. The proposed observer categories include an \"uncertain/other\" option; the plan avoids camera recording and individual GPS tracking. Reference counts in the document are estimates, not field measurements."
      },
      {
        label: "Plan status and differences between documents",
        text: "The Chayamachi plan uses P-04 for calibration and P-05/P-08 for evaluation; the MicroFlow specification describes five screen lines, L01–L05; and the downloaded thesis WBS lists a range of four to ten candidate sites and multiple draft schedules. These are pre-fieldwork planning documents, not a single finalized protocol. Locations, scope, and dates still need to be reconciled before the survey."
      }
    ])
  });

  const otherGroups = mergeItems(source.otherGroups, [
    {
      title: "Video, streaming, and visual design",
      items: mergeItems(source.otherGroups[0].items, [
        {
          title: "3D views of Umeda",
          description: "Created Blender scenes inspired by Umeda's blocks and Grand Green Osaka, with day/night stills and an aerial fly-through."
        },
        {
          title: "Meaningless handwashing",
          description: "A short social video designed as a seamless loop from its ending back to its opening; contributed to structure and editing direction."
        },
        {
          title: "Sojo Quest",
          description: "Operated camera 1 for an interactive live broadcast at the campus festival, planning storyboards and shot sequences with the technical team."
        },
        {
          title: "Five familiar things about Sojo",
          description: "Led the storyboard in a team production and directed the use of captions and sound effects."
        }
      ])
    },
    {
      title: "Service and web concepts",
      items: mergeItems(source.otherGroups[1].items, [
        {
          title: "Go Now!",
          description: "Designed a service that recommends one restaurant to people overwhelmed by choices, including the user flow, value for restaurants, and a commercial storyboard."
        },
        {
          title: "Go Now! ML Edition",
          description: "A web-app specification covering a three-screen flow, one-result recommendations, a 15-minute arrival timer, store-side vacancy controls, and API/data design. No integration with real restaurants or live inventory, or operation as a production service, has been verified. The separately shown weight-update code is a small educational prototype using in-demo feedback."
        }
      ])
    },
    {
      title: "Community, education, and games",
      items: mergeItems(source.otherGroups[2].items, [
        {
          title: "Community engagement and places to belong",
          description: "Developed a concept using existing community resources, with participation measures and criteria for reviewing activities."
        },
        {
          title: "Tutoring and learning support",
          description: "Designed a four-stage practice method for foundational materials and a checklist for reflecting on learning difficulties."
        },
        {
          title: "2D game about agriculture and factory automation",
          description: "Designed the concept and Unity C# scripts for a game combining farming, transport, and power management."
        },
        {
          title: "Harvest & Gear 2D",
          description: "A local HTML prototype for a 2D sandbox combining farming and factory automation. The interface shows day/time progression, a day/night cycle, resources, experience, and connected production tasks. Public demo availability and third-party asset permissions have not been verified."
        }
      ])
    },
    {
      title: "Automation",
      items: mergeItems(source.otherGroups[3].items, [
        {
          title: "Weather-based clothing suggestions",
          description: "Designed an automation concept using Google Apps Script and spreadsheets, with a 22-week development plan."
        }
      ])
    },
    {
      title: "Urban and spatial web experiences",
      items: mergeItems(source.otherGroups[4].items, [
        {
          title: "Grand Green Osaka venue guide",
          description: "A local prototype guiding users through the south and north buildings and Umekita Park with a schematic 3D map, search across 39 venues, area/category filters, and detail pages. The publication rights for listing data and assets, and a public demo URL, have not been confirmed."
        },
        {
          title: "Kōsa | A commons inn at the end of an alley",
          description: "A concept page for an inn centered on alleys and shared neighborhood space. Design notes describe map-like navigation, an editorial layout with generous whitespace, and restrained motion. It does not represent an operating property or booking service."
        },
        {
          title: "Canyon Circuit | 3D arcade racer",
          description: "The local README describes a Three.js, TypeScript, and Vite racing game with split-screen play, track editing, and ghost racing. It notes AI-generated 3D assets. Individual ownership and a distributable demo were not established, so it is not presented as a featured or solo-authored project."
        },
        {
          title: "GeoFlow ML | Spatial footfall and route dashboard",
          description: "A local HTML prototype with a 3×3 grid of 500 m cells, scenario presets, adjustable inputs, baseline comparison, and visualized station access, land use, rivers, and railways. Cell baselines and coefficients are embedded in the file; no live data API or field validation was found. The accompanying record still has blank fields for dates, role, some technologies, and screenshots, so it is not evidence of measured results or predictive accuracy."
        }
      ])
    },
    {
      title: "Travel, learning, and creative prototypes",
      items: mergeItems(source.otherGroups[5].items, [
        {
          title: "3.5 kg Minimal Travel",
          description: "A single-file HTML prototype combining weather-based routes, a luggage-weight limit, anonymous observation missions, and an A4 field notebook."
        },
        {
          title: "Three choices for the neighborhood",
          description: "A prototype for choosing weekend activities, making a brief note when leaving early, and collecting discovery cards and community votes. No real-world use has been evaluated."
        },
        {
          title: "Learning habits and research companion board",
          description: "A browser prototype for 15-minute study sessions, one-line error notes, next-day retests, and structuring research-paper paragraphs. No learning outcomes have been measured."
        },
        {
          title: "FocusLog 30% | Learning and mastery tracker",
          description: "A learning-support HTML prototype built around locking in one study resource, starting with a small 30% goal (such as 10 minutes, three questions, or one paragraph), recording an error in a line of up to 25 characters, and trying to reproduce the answer from a blank page the next day. A five-level rubric tracks progress from not-yet-mastered to explaining the concept to someone else. No comparative learning study has been conducted."
        },
        {
          title: "Hourglass & RQ Gap Builder | Research and proposal planner",
          description: "A local HTML prototype with academic-research and proposal presets, IMRaD and 15-paragraph role templates, and a five-axis research-question gap worksheet. It can produce an A4 planning sheet. It has not been evaluated for research quality or acceptance outcomes."
        },
        {
          title: "Problem-to-solution portfolio builder",
          description: "A downloaded specification proposes a web app for organizing projects as problem/solution pairs, searching by domain and design pattern, editing project cards, exporting JSON/CSV, and printing a submission-ready list. The specification was reviewed, but a working app and its implementation owner were not verified."
        },
        {
          title: "WBS and acceptance-criteria framework (specification)",
          description: "A downloaded specification defines a standard 22-week, four-phase plan, separate approval gates and protected schedule buffers, and acceptance criteria for functional and non-functional requirements. This is a documented planning framework, not evidence of application to a real project or schedule improvement."
        },
        {
          title: "Bridging field needs and technology",
          description: "A prototype conversation aid that organizes interview notes into problems, constraints, a minimum implementation, and agreed decisions."
        }
      ])
    }
  ]);

  window.portfolioContentEn = Object.assign({}, source, {
    displayName: "Rick Har",
    affiliation: "",
    focusAreas: [
      "Data analysis & machine learning",
      "User-facing prototypes & interface design",
      "Planning & production coordination"
    ],
    publicLinks: [
      { label: "GitHub profile", url: "https://github.com/Rick-Har" }
    ],
    headline: "Connecting data with real-world needs. Designing tools and experiences that help people take the next step.",
    introduction:
      "I study how people move through urban space and why they choose particular places, using data analysis and prototypes. My work spans footfall prediction for new commercial facilities, a 3D game about pedestrian flow north of Osaka Station, and a public-health video developed with a local government team. I value listening to stakeholders before reaching for technology, and I judge work by the value it creates for its users, not by the number of features completed. Last updated: December 25, 2026.",
    featuredProjects: featuredProjects,
    codeSamples: codeSamples,
    research: research,
    otherGroups: otherGroups
  });
})();
