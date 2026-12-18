export interface ToolInfo {
  name: string;
  href: string;
  short: string;
}

export const tools: ToolInfo[] = [
  {
    name: 'Mouse Latency Test',
    href: '/',
    short: 'Measures click-to-screen latency, average response time, and estimated polling rate.',
  },
  {
    name: 'Mouse Polling Rate Test',
    href: '/mouse-polling-rate-test',
    short: 'Reads how many reports your mouse sends each second, from 125 Hz to 8000 Hz.',
  },
  {
    name: 'Mouse Scroll Wheel Test',
    href: '/mouse-scroll-wheel-test',
    short: 'Checks scroll direction, skipped steps, and inconsistent notches.',
  },
  {
    name: 'Mouse DPI Analyzer',
    href: '/mouse-dpi-analyzer',
    short: 'Compares your set DPI with the distance the cursor actually travels.',
  },
  {
    name: 'Mouse DPI Calculator',
    href: '/mouse-dpi-calculator',
    short: 'Converts your in-game sensitivity when you change DPI so your aim keeps the same feel.',
  },
  {
    name: 'Sensitivity Converter',
    href: '/sensitivity-converter',
    short: 'Moves a sensitivity setting from one game to another without changing your turn distance.',
  },
  {
    name: 'Mouse Tester',
    href: '/mouse-tester',
    short: 'Tests every button, the wheel, and double-click faults in one place.',
  },
];

export const relatedTools = (current?: string) =>
  tools.filter((tool) => tool.href !== current).slice(0, 6);
