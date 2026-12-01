import { WireframeProject, WireframeScreen } from '../types/studio';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function generateScreenSvg(screen: WireframeScreen): string {
  const width = screen.device === 'ios' ? 390 : 360;
  const height = screen.device === 'ios' ? 844 : 800;
  const paddingX = 20;
  const innerWidth = width - paddingX * 2;
  let cursorY = 56;

  const elements: string[] = [];

  // Status bar wireframe
  elements.push(
    `<g id="status-bar">
      <rect x="0" y="0" width="${width}" height="44" fill="#F8FAFC" />
      <text x="24" y="27" font-family="sans-serif" font-size="12" font-weight="600" fill="#334155">9:41</text>
      <rect x="${width - 54}" y="17" width="26" height="12" rx="2" fill="none" stroke="#334155" stroke-width="1.5" />
      <rect x="${width - 51}" y="20" width="16" height="6" fill="#334155" />
    </g>`
  );

  for (const block of screen.blocks) {
    const h = block.height;
    const y = cursorY;

    if (block.type === 'top-bar') {
      elements.push(
        `<g id="${escapeXml(block.id)}">
          <rect x="0" y="${y}" width="${width}" height="${h}" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1" />
          <text x="20" y="${y + h / 2 + 5}" font-family="sans-serif" font-size="15" font-weight="700" fill="#0F172A">${escapeXml(block.label)}</text>
          ${block.sublabel ? `<text x="${width - 20}" y="${y + h / 2 + 4}" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">${escapeXml(block.sublabel)}</text>` : ''}
        </g>`
      );
    } else if (block.type === 'tab-bar') {
      const tabY = Math.max(y, height - h - 12);
      const items = block.label.split('|').map((s) => s.trim());
      const colW = width / Math.max(items.length, 1);
      const tabMarkup = items
        .map(
          (item, i) =>
            `<g>
              <rect x="${i * colW + colW / 2 - 9}" y="${tabY + 10}" width="18" height="18" rx="3" fill="${i === 0 ? '#334155' : 'none'}" stroke="#334155" stroke-width="1.5" />
              <text x="${i * colW + colW / 2}" y="${tabY + 42}" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">${escapeXml(item)}</text>
            </g>`
        )
        .join('\n');
      elements.push(
        `<g id="${escapeXml(block.id)}">
          <rect x="0" y="${tabY}" width="${width}" height="${h}" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" />
          ${tabMarkup}
        </g>`
      );
    } else if (block.type === 'image-box' || block.type === 'map-canvas') {
      elements.push(
        `<g id="${escapeXml(block.id)}">
          <rect x="${paddingX}" y="${y}" width="${innerWidth}" height="${h}" rx="6" fill="#F1F5F9" stroke="#64748B" stroke-width="1.5" />
          <line x1="${paddingX}" y1="${y}" x2="${paddingX + innerWidth}" y2="${y + h}" stroke="#CBD5E1" stroke-width="1.5" />
          <line x1="${paddingX + innerWidth}" y1="${y}" x2="${paddingX}" y2="${y + h}" stroke="#CBD5E1" stroke-width="1.5" />
          <rect x="${width / 2 - 90}" y="${y + h / 2 - 14}" width="180" height="28" rx="4" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1" />
          <text x="${width / 2}" y="${y + h / 2 + 4}" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="600" fill="#334155">${escapeXml(block.label)}</text>
        </g>`
      );
    } else if (block.type === 'primary-button') {
      elements.push(
        `<g id="${escapeXml(block.id)}">
          <rect x="${paddingX}" y="${y}" width="${innerWidth}" height="${h}" rx="8" fill="#1E293B" />
          <text x="${width / 2}" y="${y + h / 2 + 5}" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="600" fill="#FFFFFF">${escapeXml(block.label)}</text>
        </g>`
      );
    } else if (block.type === 'secondary-button') {
      elements.push(
        `<g id="${escapeXml(block.id)}">
          <rect x="${paddingX}" y="${y}" width="${innerWidth}" height="${h}" rx="8" fill="#FFFFFF" stroke="#334155" stroke-width="1.5" />
          <text x="${width / 2}" y="${y + h / 2 + 5}" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="600" fill="#1E293B">${escapeXml(block.label)}</text>
        </g>`
      );
    } else if (block.type === 'search-bar') {
      elements.push(
        `<g id="${escapeXml(block.id)}">
          <rect x="${paddingX}" y="${y}" width="${innerWidth}" height="${h}" rx="8" fill="#F1F5F9" stroke="#64748B" stroke-width="1.5" />
          <circle cx="${paddingX + 18}" cy="${y + h / 2}" r="6" fill="none" stroke="#475569" stroke-width="1.5" />
          <text x="${paddingX + 34}" y="${y + h / 2 + 4}" font-family="sans-serif" font-size="13" fill="#475569">${escapeXml(block.label)}</text>
        </g>`
      );
    } else if (block.type === 'grid-cards') {
      const gap = 12;
      const cardW = (innerWidth - gap) / 2;
      const parts = block.label.split('|').map((s) => s.trim());
      elements.push(
        `<g id="${escapeXml(block.id)}">
          <rect x="${paddingX}" y="${y}" width="${cardW}" height="${h}" rx="6" fill="#FFFFFF" stroke="#64748B" stroke-width="1.5" />
          <text x="${paddingX + 12}" y="${y + h / 2 + 4}" font-family="sans-serif" font-size="12" font-weight="600" fill="#1E293B">${escapeXml(parts[0] || 'Card A')}</text>
          <rect x="${paddingX + cardW + gap}" y="${y}" width="${cardW}" height="${h}" rx="6" fill="#FFFFFF" stroke="#64748B" stroke-width="1.5" />
          <text x="${paddingX + cardW + gap + 12}" y="${y + h / 2 + 4}" font-family="sans-serif" font-size="12" font-weight="600" fill="#1E293B">${escapeXml(parts[1] || 'Card B')}</text>
        </g>`
      );
    } else {
      elements.push(
        `<g id="${escapeXml(block.id)}">
          <rect x="${paddingX}" y="${y}" width="${innerWidth}" height="${h}" rx="6" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5" />
          <text x="${paddingX + 12}" y="${y + 24}" font-family="sans-serif" font-size="13" font-weight="600" fill="#0F172A">${escapeXml(block.label)}</text>
          ${block.sublabel ? `<text x="${paddingX + 12}" y="${y + 44}" font-family="sans-serif" font-size="12" fill="#475569">${escapeXml(block.sublabel)}</text>` : ''}
        </g>`
      );
    }

    cursorY += h + 12;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="#FFFFFF" />
  ${elements.join('\n  ')}
</svg>`;
}

export function generateProjectMarkdown(project: WireframeProject): string {
  const lines: string[] = [
    `# ${project.name} — Early-Stage UX & Wireframing Brief`,
    ``,
    `**Domain:** ${project.domain}`,
    `**Research Method:** ${project.researchMethod}`,
    `**Target Platform:** ${project.targetPlatform}`,
    ``,
    `## Problem Statement`,
    project.problemStatement,
    ``,
    `## 1. User Research Observations (${project.researchNotes.length})`,
    ...project.researchNotes.map(
      (n) => `- **[${n.category.toUpperCase()}]** (${n.participant} · ${n.method}): ${n.observation}${n.quote ? ` — _"${n.quote}"_` : ''}`
    ),
    ``,
    `## 2. Prioritized User Needs (${project.userNeeds.length})`,
    ...project.userNeeds.map((u) => `- **[${u.priority}]** ${u.hmwStatement} _(${u.frequency})_`),
    ``,
    `## 3. User Personas (${project.personas.length})`,
    ...project.personas.flatMap((p) => [
      `### ${p.name} — ${p.role} (${p.age}, ${p.location})`,
      `> "${p.quote}"`,
      ``,
      p.bio,
      `- **Goals:** ${p.goals.join('; ')}`,
      `- **Frustrations:** ${p.frustrations.join('; ')}`,
      `- **Mobile Context:** ${p.mobileContext}`,
      ``
    ]),
    `## 4. User Flow Architecture (${project.flowNodes.length} Nodes)`,
    ...project.flowNodes.map((n) => `- **${n.title}** [${n.kind}]: ${n.subtitle}`),
    ``,
    `## 5. Low-Fidelity Wireframe Screens (${project.screens.length})`,
    ...project.screens.map((s) => `- **${s.code}: ${s.name}** (${s.device.toUpperCase()}) — ${s.goal} (${s.blocks.length} wireframe blocks)`),
    ``,
    `## 6. Design Thinking Process Documentation`,
    `### Empathize`,
    project.designThinking.empathizeSummary || '_Not yet documented._',
    ``,
    `### Define (Point of View)`,
    project.designThinking.definePov || '_Not yet documented._',
    ``,
    `### Ideate`,
    project.designThinking.ideateConcepts || '_Not yet documented._',
    ``,
    `### Prototype`,
    project.designThinking.prototypeDecisions || '_Not yet documented._',
    ``,
    `### Test Plan`,
    project.designThinking.testPlanNotes || '_Not yet documented._'
  ];

  return lines.join('\n');
}
