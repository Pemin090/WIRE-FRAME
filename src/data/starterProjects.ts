import { WireframeProject } from '../types/studio';

export const STARTER_PROJECTS: WireframeProject[] = [
  {
    id: 'proj-pulseroute',
    name: 'PulseRoute Commute',
    domain: 'Urban Micro-Transit & Route Companion',
    problemStatement:
      'Daily multimodal commuters struggle to combine bus, bike-share, and walking legs in one glanceable interface while walking in bright daylight or holding a coffee.',
    researchMethod: '12 Contextual Commuter Interviews + 48-Respondent Diary Survey',
    targetPlatform: 'iOS (390×844) & Android (360×800)',
    updatedAt: 'Nov 2026',
    researchNotes: [
      {
        id: 'rn-1',
        participant: 'P02 · Transit Rider',
        method: 'Contextual Inquiry',
        category: 'pain-point',
        observation:
          'Users switch between three separate apps (maps, bike dock availability, and fare QR) at transfer stations.',
        quote: 'By the time I unlock the third app, the shuttle pulls away from the curb.'
      },
      {
        id: 'rn-2',
        participant: 'P05 · Field Coordinator',
        method: 'User Interview',
        category: 'need',
        observation:
          'Commuters need one-thumb primary actions anchored in the bottom 35% of the screen during movement.',
        quote: 'I am usually carrying a bag on one shoulder, so top-left menus are impossible.'
      },
      {
        id: 'rn-3',
        participant: 'P07 · Daily Cyclist',
        method: 'Diary Study',
        category: 'behavior',
        observation:
          'Riders check departure countdowns 3–5 minutes before leaving home rather than reading full turn-by-turn maps.',
        quote: 'I just need to know whether to walk fast or take my time.'
      },
      {
        id: 'rn-4',
        participant: 'P09 · Freelance Architect',
        method: 'User Interview',
        category: 'pain-point',
        observation:
          'Low-contrast maps and dense route tables become unreadable in direct midday sunlight.',
        quote: 'Tiny gray departure minutes disappear on my screen outside.'
      },
      {
        id: 'rn-5',
        participant: 'P11 · Graduate Student',
        method: 'Survey Synthesis',
        category: 'opportunity',
        observation:
          '82% of surveyed riders want an automatic fallback alert when a bike dock fills up before arrival.',
        quote: 'Tell me two blocks early so I can pivot to the tram stop.'
      }
    ],
    userNeeds: [
      {
        id: 'un-1',
        hmwStatement:
          'How might we consolidate transit countdowns, bike dock counts, and fare pass access onto a single glanceable home screen?',
        priority: 'High',
        frequency: '10 / 12 participants',
        linkedObservationIds: ['rn-1', 'rn-3']
      },
      {
        id: 'un-2',
        hmwStatement:
          'How might we keep all primary route-start and pass actions within comfortable one-handed thumb reach?',
        priority: 'High',
        frequency: '9 / 12 participants',
        linkedObservationIds: ['rn-2']
      },
      {
        id: 'un-3',
        hmwStatement:
          'How might we surface proactive transfer alerts when dock capacity or line delays threaten a connection?',
        priority: 'Medium',
        frequency: '7 / 12 participants',
        linkedObservationIds: ['rn-4', 'rn-5']
      }
    ],
    personas: [
      {
        id: 'per-maya',
        name: 'Maya Chen',
        role: 'Multimodal Product Designer',
        age: 29,
        location: 'Seattle, WA',
        avatarUrl: '/src/assets/images/persona_maya_chen_1796102437005.jpg',
        quote: 'I want to glance once at my phone on the stairs and know if I can catch the 8:14 express.',
        bio: 'Combines city bike-share with light rail four days a week. Values calm, predictable departure windows and hates juggling multiple pass apps at turnstiles.',
        goals: [
          'Verify next transfer arrival in under 3 seconds',
          'Keep transit pass accessible without leaving route view',
          'Discover reliable backup legs when rain cancels biking'
        ],
        frustrations: [
          'Tiny tap targets in top corners while walking briskly',
          'Empty bike docks discovered only after arriving at the station',
          'Cluttered map layers hiding actual departure minutes'
        ],
        mobileContext: 'One-handed portrait use outdoors, often carrying a tote bag or umbrella.',
        techComfort: 'Proficient',
        linkedNeedIds: ['un-1', 'un-2']
      },
      {
        id: 'per-marcus',
        name: 'Marcus Vance',
        role: 'Urban Logistics Coordinator',
        age: 38,
        location: 'Chicago, IL',
        avatarUrl: '/src/assets/images/persona_marcus_vance_1796102437630.jpg',
        quote: 'If a line stalls mid-trip, give me one clear alternative instead of ten confusing route rows.',
        bio: 'Travels across four industrial and downtown districts daily for site check-ins. Needs resilient offline fallback routes and high-contrast legibility.',
        goals: [
          'Compare fastest vs. fewest-transfer trips immediately',
          'Receive early disruption alerts before reaching a station',
          'Save three pinned job-site destinations for instant launch'
        ],
        frustrations: [
          'Having to re-type frequent destinations every morning',
          'Low-contrast badges that wash out in bright street glare',
          'No clear indication of total door-to-door trip cost'
        ],
        mobileContext: 'Frequent short bursts between meetings, bright outdoor glare, gloved hands in winter.',
        techComfort: 'Intermediate',
        linkedNeedIds: ['un-1', 'un-3']
      },
      {
        id: 'per-elena',
        name: 'Elena Rostova',
        role: 'Independent Studio Architect',
        age: 46,
        location: 'Boston, MA',
        avatarUrl: '/src/assets/images/persona_elena_rostova_1796102437961.jpg',
        quote: 'Clear typography and predictable back buttons matter far more to me than animated maps.',
        bio: 'Visits client renovation sites across unfamiliar neighborhoods. Appreciates structured step lists, readable type hierarchy, and calm confirmation screens.',
        goals: [
          'Preview walking distance and elevation before committing',
          'Switch cleanly between list directions and map context',
          'Share estimated arrival time with clients in two taps'
        ],
        frustrations: [
          'Surprise steep climbs or unlit shortcuts',
          'Hidden modal sheets that lose her route progress',
          'Overwhelming jargon and abbreviated transit codes'
        ],
        mobileContext: 'Checks phone stationary at coffee shops before walking, prefers clear typography.',
        techComfort: 'Intermediate',
        linkedNeedIds: ['un-2', 'un-3']
      }
    ],
    flowNodes: [
      {
        id: 'fn-1',
        kind: 'entry',
        title: 'Launch App',
        subtitle: 'Morning commute intent',
        x: 60,
        y: 170
      },
      {
        id: 'fn-2',
        kind: 'screen',
        title: 'Home Dashboard',
        subtitle: 'Pinned stops & search',
        x: 270,
        y: 170,
        linkedScreenId: 'scr-home'
      },
      {
        id: 'fn-3',
        kind: 'decision',
        title: 'Pinned Route?',
        subtitle: 'Saved vs. new search',
        x: 490,
        y: 170
      },
      {
        id: 'fn-4',
        kind: 'screen',
        title: 'Route Comparison',
        subtitle: 'Multimodal leg options',
        x: 720,
        y: 80,
        linkedScreenId: 'scr-routes'
      },
      {
        id: 'fn-5',
        kind: 'screen',
        title: 'Live Trip & Pass',
        subtitle: 'Active countdown + QR',
        x: 720,
        y: 260,
        linkedScreenId: 'scr-live'
      },
      {
        id: 'fn-6',
        kind: 'outcome',
        title: 'Arrival Logged',
        subtitle: 'Trip summary & saved time',
        x: 960,
        y: 170,
        linkedScreenId: 'scr-summary'
      }
    ],
    flowEdges: [
      { id: 'fe-1', from: 'fn-1', to: 'fn-2', label: 'Open' },
      { id: 'fe-2', from: 'fn-2', to: 'fn-3', label: 'Select' },
      { id: 'fe-3', from: 'fn-3', to: 'fn-4', label: 'New Search' },
      { id: 'fe-4', from: 'fn-3', to: 'fn-5', label: '1-Tap Pinned' },
      { id: 'fe-5', from: 'fn-4', to: 'fn-5', label: 'Start Route' },
      { id: 'fe-6', from: 'fn-5', to: 'fn-6', label: 'Complete' }
    ],
    screens: [
      {
        id: 'scr-home',
        code: 'S1',
        name: 'Home Dashboard',
        device: 'ios',
        goal: 'Surface pinned commute countdowns and 1-tap search within thumb reach.',
        blocks: [
          {
            id: 'b-h1',
            type: 'top-bar',
            label: 'PulseRoute · Downtown',
            sublabel: 'Profile',
            height: 48,
            skeletonMode: false,
            uxNote: 'Keep location context clear without hiding search.'
          },
          {
            id: 'b-h2',
            type: 'search-bar',
            label: 'Where to? Search stop or address',
            height: 44,
            skeletonMode: false,
            targetScreenId: 'scr-routes',
            uxNote: 'Tapping jumps directly to Route Comparison.'
          },
          {
            id: 'b-h3',
            type: 'heading-text',
            label: 'Pinned Morning Legs',
            sublabel: 'Next departures within 400m walking radius',
            height: 52,
            skeletonMode: false
          },
          {
            id: 'b-h4',
            type: 'list-card',
            label: 'Studio HQ · Line 4 + Bike Dock',
            sublabel: 'Departs in 4 min · 22 min total',
            height: 76,
            skeletonMode: false,
            targetScreenId: 'scr-live',
            uxNote: '1-tap entry to active live trip screen for repeat commuters.'
          },
          {
            id: 'b-h5',
            type: 'list-card',
            label: 'Union Station · Express Bus 18',
            sublabel: 'Departs in 9 min · 17 min total',
            height: 76,
            skeletonMode: false,
            targetScreenId: 'scr-routes'
          },
          {
            id: 'b-h6',
            type: 'annotation-note',
            label: 'UX Rationale: Primary CTA & Transit Pass sit in lower thumb zone.',
            height: 54,
            skeletonMode: false
          },
          {
            id: 'b-h7',
            type: 'primary-button',
            label: 'Open Live Transit Pass',
            height: 48,
            skeletonMode: false,
            targetScreenId: 'scr-live'
          },
          {
            id: 'b-h8',
            type: 'tab-bar',
            label: 'Home | Routes | Live | Saved',
            height: 56,
            skeletonMode: false,
            targetScreenId: 'scr-routes'
          }
        ]
      },
      {
        id: 'scr-routes',
        code: 'S2',
        name: 'Route Comparison',
        device: 'ios',
        goal: 'Compare multimodal alternatives clearly without dense nested tables.',
        blocks: [
          {
            id: 'b-r1',
            type: 'top-bar',
            label: 'Select Route',
            sublabel: 'Filter',
            height: 48,
            skeletonMode: false,
            targetScreenId: 'scr-home'
          },
          {
            id: 'b-r2',
            type: 'map-canvas',
            label: 'Route Overview Map (A → B)',
            sublabel: '2.4 km · 2 transfer options',
            height: 150,
            skeletonMode: false,
            uxNote: 'Compact 150px map preserves list visibility above fold.'
          },
          {
            id: 'b-r3',
            type: 'list-card',
            label: 'Fastest · Rail + 4 min Walk',
            sublabel: '19 min · Leaves 08:14 · $2.75',
            height: 76,
            skeletonMode: false,
            targetScreenId: 'scr-live'
          },
          {
            id: 'b-r4',
            type: 'list-card',
            label: 'Bike + Shuttle · 6 Docks Free',
            sublabel: '22 min · Leaves Now · $1.50',
            height: 76,
            skeletonMode: false,
            targetScreenId: 'scr-live'
          },
          {
            id: 'b-r5',
            type: 'toggle-row',
            label: 'Alert if bike dock < 3 spaces',
            height: 44,
            skeletonMode: false
          },
          {
            id: 'b-r6',
            type: 'primary-button',
            label: 'Start Selected Route',
            height: 48,
            skeletonMode: false,
            targetScreenId: 'scr-live'
          },
          {
            id: 'b-r7',
            type: 'tab-bar',
            label: 'Home | Routes | Live | Saved',
            height: 56,
            skeletonMode: false,
            targetScreenId: 'scr-home'
          }
        ]
      },
      {
        id: 'scr-live',
        code: 'S3',
        name: 'Live Trip & Pass',
        device: 'ios',
        goal: 'Combine active next-step guidance with instant turnstile QR access.',
        blocks: [
          {
            id: 'b-l1',
            type: 'top-bar',
            label: 'Active Trip · 18 min left',
            sublabel: 'End',
            height: 48,
            skeletonMode: false,
            targetScreenId: 'scr-routes'
          },
          {
            id: 'b-l2',
            type: 'heading-text',
            label: 'Board Northbound Platform 2',
            sublabel: 'Arrives in 3 min · On Schedule',
            height: 58,
            skeletonMode: false
          },
          {
            id: 'b-l3',
            type: 'image-box',
            label: 'Tap-to-Scan QR Transit Pass',
            height: 150,
            skeletonMode: false,
            uxNote: 'Embedded QR avoids switching apps at station gates.'
          },
          {
            id: 'b-l4',
            type: 'grid-cards',
            label: 'Next Leg: Bike Dock #14 | 5 Free',
            height: 82,
            skeletonMode: false
          },
          {
            id: 'b-l5',
            type: 'secondary-button',
            label: 'Share Live ETA',
            height: 44,
            skeletonMode: false
          },
          {
            id: 'b-l6',
            type: 'primary-button',
            label: 'Mark Trip Arrived',
            height: 48,
            skeletonMode: false,
            targetScreenId: 'scr-summary'
          }
        ]
      },
      {
        id: 'scr-summary',
        code: 'S4',
        name: 'Arrival Summary',
        device: 'ios',
        goal: 'Confirm arrival, summarize time saved, and offer 1-tap save to pinned.',
        blocks: [
          {
            id: 'b-s1',
            type: 'top-bar',
            label: 'Trip Complete',
            sublabel: 'Done',
            height: 48,
            skeletonMode: false,
            targetScreenId: 'scr-home'
          },
          {
            id: 'b-s2',
            type: 'heading-text',
            label: 'Arrived at Studio HQ',
            sublabel: 'Total duration 19 min · 4 min faster than driving',
            height: 60,
            skeletonMode: false
          },
          {
            id: 'b-s3',
            type: 'grid-cards',
            label: 'Distance: 4.2 km | Cost: $2.75',
            height: 88,
            skeletonMode: false
          },
          {
            id: 'b-s4',
            type: 'toggle-row',
            label: 'Pin this route to Home',
            height: 44,
            skeletonMode: false
          },
          {
            id: 'b-s5',
            type: 'primary-button',
            label: 'Return to Home Dashboard',
            height: 48,
            skeletonMode: false,
            targetScreenId: 'scr-home'
          }
        ]
      }
    ],
    designThinking: {
      empathizeSummary:
        'Shadowed 12 multimodal commuters across morning and evening peaks. Observed repeated friction when switching between map navigation, micromobility dock inventory, and mobile ticket wallets while walking outdoors.',
      definePov:
        'Busy urban commuters need a single, one-handed trip companion that merges live departure countdowns with embedded pass access because juggling multiple apps at transfers causes missed connections.',
      ideateConcepts:
        'Explored three directions: (A) Full-screen map with floating cards, (B) Widget-first countdown board, and (C) Hybrid Thumb-Zone Companion placing pinned routes and fare pass access in the bottom 40% of the viewport. Selected Concept C for low-stress outdoor legibility.',
      prototypeDecisions:
        'Kept all four core screens strictly in grayscale lo-fi hierarchy to validate tap flow, information density, and 44px minimum touch targets before introducing visual branding or color.',
      testPlanNotes:
        'Run 5 moderated 15-minute clickable lo-fi wireframe tests asking participants to launch a pinned trip, switch to an alternate bike+bus route, and surface the QR pass in under 10 seconds.',
      usabilityScenarios: [
        {
          id: 'uts-1',
          task: 'Find and start a pinned morning commute route from Home in <= 2 taps.',
          successMetric: '90% completion without hesitation',
          status: 'Validated'
        },
        {
          id: 'uts-2',
          task: 'Compare two multimodal options and enable bike dock low-capacity alerts.',
          successMetric: 'Zero missed toggle discoveries',
          status: 'Planned'
        },
        {
          id: 'uts-3',
          task: 'Access QR transit pass during an active trip without exiting navigation.',
          successMetric: 'Under 3 seconds from live trip view',
          status: 'Needs Iteration'
        }
      ]
    }
  },
  {
    id: 'proj-dayspring',
    name: 'DaySpring Habit Log',
    domain: 'Minimalist Daily Routine & Hydration Tracker',
    problemStatement:
      'People starting morning wellness routines abandon overly complex habit trackers filled with streaks, charts, and social feeds within two weeks.',
    researchMethod: '8 Semi-Structured Interviews + Abandonment Audit',
    targetPlatform: 'iOS (390×844)',
    updatedAt: 'Nov 2026',
    researchNotes: [
      {
        id: 'ds-rn-1',
        participant: 'P01 · Remote Nurse',
        method: 'User Interview',
        category: 'pain-point',
        observation: 'Punitive broken-streak badges trigger guilt and lead users to delete the app after one missed shift.',
        quote: 'One 12-hour shift wiped out my 18-day streak and I never opened it again.'
      },
      {
        id: 'ds-rn-2',
        participant: 'P04 · Graduate Researcher',
        method: 'Diary Study',
        category: 'need',
        observation: 'Users prefer a calm 3-item daily focus list that logs completion in a single tap.',
        quote: 'Give me three quiet checkboxes, not twenty analytics graphs.'
      }
    ],
    userNeeds: [
      {
        id: 'ds-un-1',
        hmwStatement: 'How might we frame daily check-ins around gentle consistency rather than fragile streak counters?',
        priority: 'High',
        frequency: '7 / 8 participants',
        linkedObservationIds: ['ds-rn-1', 'ds-rn-2']
      }
    ],
    personas: [
      {
        id: 'ds-per-1',
        name: 'Maya Chen',
        role: 'Hospital Shift Coordinator',
        age: 29,
        location: 'Portland, OR',
        avatarUrl: '/src/assets/images/persona_maya_chen_1796102437005.jpg',
        quote: 'I just want to log water and a 10-minute walk before bed without feeling judged.',
        bio: 'Works rotating hospital schedules and wants a non-judgmental pocket checklist for hydration, stretch breaks, and sleep wind-down.',
        goals: ['Log daily water intake in one tap', 'Adjust routine for night-shift days'],
        frustrations: ['Guilt-inducing streak resets', 'Noisy push notifications during sleep hours'],
        mobileContext: 'Used briefly at breakfast and bedside in dim light.',
        techComfort: 'Proficient',
        linkedNeedIds: ['ds-un-1']
      }
    ],
    flowNodes: [
      { id: 'ds-fn-1', kind: 'entry', title: 'Morning Reminder', subtitle: 'Quiet summary', x: 80, y: 160 },
      { id: 'ds-fn-2', kind: 'screen', title: 'Today Checklist', subtitle: '3 core habits', x: 340, y: 160, linkedScreenId: 'ds-scr-1' },
      { id: 'ds-fn-3', kind: 'outcome', title: 'Add Habit Form', subtitle: 'Custom cadence', x: 640, y: 160, linkedScreenId: 'ds-scr-2' }
    ],
    flowEdges: [
      { id: 'ds-fe-1', from: 'ds-fn-1', to: 'ds-fn-2', label: 'Open Today' },
      { id: 'ds-fe-2', from: 'ds-fn-2', to: 'ds-fn-3', label: 'Tap + New' }
    ],
    screens: [
      {
        id: 'ds-scr-1',
        code: 'S1',
        name: 'Today Checklist',
        device: 'ios',
        goal: 'Provide a calm 3-habit check-in list with zero punitive badges.',
        blocks: [
          { id: 'ds-b1', type: 'top-bar', label: 'Today · Nov 30', sublabel: 'History', height: 48, skeletonMode: false },
          { id: 'ds-b2', type: 'heading-text', label: '3 Daily Anchors', sublabel: '2 of 3 completed today', height: 54, skeletonMode: false },
          { id: 'ds-b3', type: 'toggle-row', label: 'Hydration · 2.0L Target', height: 48, skeletonMode: false },
          { id: 'ds-b4', type: 'toggle-row', label: '15-Min Mobility Walk', height: 48, skeletonMode: false },
          { id: 'ds-b5', type: 'toggle-row', label: 'Screen-Free Wind Down', height: 48, skeletonMode: false },
          { id: 'ds-b6', type: 'primary-button', label: 'Add New Habit', height: 48, skeletonMode: false, targetScreenId: 'ds-scr-2' },
          { id: 'ds-b7', type: 'tab-bar', label: 'Today | Rhythm | Settings', height: 56, skeletonMode: false }
        ]
      },
      {
        id: 'ds-scr-2',
        code: 'S2',
        name: 'Create Habit',
        device: 'ios',
        goal: 'Configure a habit with flexible shift-friendly cadence.',
        blocks: [
          { id: 'ds-b8', type: 'top-bar', label: 'New Habit', sublabel: 'Cancel', height: 48, skeletonMode: false, targetScreenId: 'ds-scr-1' },
          { id: 'ds-b9', type: 'input-field', label: 'Habit Name', sublabel: 'e.g., Afternoon Tea Break', height: 64, skeletonMode: false },
          { id: 'ds-b10', type: 'input-field', label: 'Preferred Window', sublabel: 'Flexible · Anytime', height: 64, skeletonMode: false },
          { id: 'ds-b11', type: 'toggle-row', label: 'Pause reminders on off-days', height: 48, skeletonMode: false },
          { id: 'ds-b12', type: 'primary-button', label: 'Save to Today', height: 48, skeletonMode: false, targetScreenId: 'ds-scr-1' }
        ]
      }
    ],
    designThinking: {
      empathizeSummary: 'Interviewed 8 users who abandoned mainstream habit trackers within 14 days.',
      definePov: 'Rotating-schedule workers need forgiving daily habit anchors because rigid 24-hour streaks penalize normal life changes.',
      ideateConcepts: 'Prioritized a 3-item cap on the Today view and flexible window reminders instead of strict alarm times.',
      prototypeDecisions: 'Designed two ultra-focused lo-fi screens using simple toggle rows and minimal form inputs.',
      testPlanNotes: 'Evaluate comprehension of "Flexible Window" wording during 5-minute paper/lo-fi prototype walkthroughs.',
      usabilityScenarios: [
        {
          id: 'ds-uts-1',
          task: 'Check off two habits and create one flexible habit.',
          successMetric: 'Completed in under 45 seconds',
          status: 'Validated'
        }
      ]
    }
  }
];

export function createBlankProject(name: string): WireframeProject {
  const id = `proj-${Date.now()}`;
  return {
    id,
    name: name.trim() || 'Untitled Mobile Concept',
    domain: 'Mobile Application Concept',
    problemStatement: 'Describe the core user problem this mobile app solves...',
    researchMethod: 'User Interviews & Task Observation',
    targetPlatform: 'iOS (390×844)',
    updatedAt: 'Nov 2026',
    researchNotes: [],
    userNeeds: [],
    personas: [],
    flowNodes: [
      { id: 'fn-start', kind: 'entry', title: 'App Launch', subtitle: 'Initial entry', x: 80, y: 170 },
      { id: 'fn-home', kind: 'screen', title: 'Home Screen', subtitle: 'Primary view', x: 340, y: 170, linkedScreenId: 'scr-1' }
    ],
    flowEdges: [{ id: 'fe-start', from: 'fn-start', to: 'fn-home', label: 'Open' }],
    screens: [
      {
        id: 'scr-1',
        code: 'S1',
        name: 'Home Screen',
        device: 'ios',
        goal: 'Primary entry layout',
        blocks: [
          { id: 'b-init-1', type: 'top-bar', label: 'App Title', sublabel: 'Menu', height: 48, skeletonMode: false },
          { id: 'b-init-2', type: 'heading-text', label: 'Welcome Headline', sublabel: 'Supporting single-line description', height: 54, skeletonMode: false },
          { id: 'b-init-3', type: 'image-box', label: 'Hero Media Placeholder', height: 140, skeletonMode: false },
          { id: 'b-init-4', type: 'primary-button', label: 'Primary Action', height: 48, skeletonMode: false },
          { id: 'b-init-5', type: 'tab-bar', label: 'Home | Explore | Saved | Profile', height: 56, skeletonMode: false }
        ]
      }
    ],
    designThinking: {
      empathizeSummary: '',
      definePov: '',
      ideateConcepts: '',
      prototypeDecisions: '',
      testPlanNotes: '',
      usabilityScenarios: []
    }
  };
}
