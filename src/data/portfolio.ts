export const profile = {
  name: 'Roy Miranda',
  role: 'Full-Stack Software Engineer',
  email: 'royettemiranda@outlook.com',
  linkedin: 'https://www.linkedin.com/in/royette-miranda/',
  summary: 'I build web interfaces and the systems that move data behind them.',
};

export const focusAreas = [
  { title: 'Applications', detail: 'I build web interfaces and the APIs that power them.' },
  { title: 'Data systems', detail: 'I build ETL pipelines and connect systems through events.' },
  { title: 'Delivery', detail: 'I automate builds and deployments on AWS and Azure.' },
];

export const skillGroups = [
  { title: 'Programming languages', items: ['JavaScript', 'TypeScript', 'Python', 'C#', 'C++', 'Rust'] },
  { title: 'Frameworks & tools', items: ['Next.js', 'React', 'Tailwind CSS', 'shadcn/ui', 'Recharts', 'Django', 'Django REST Framework', 'Unity', 'Blender', 'model-viewer'] },
  { title: 'Architecture & data', items: ['Frontend development', 'Backend development', 'PostgreSQL', 'SQLite', 'ETL workflows', 'Event-driven architecture'] },
  { title: 'Cloud & delivery', items: ['AWS', 'Microsoft Azure', 'Vercel', 'Git', 'CI/CD pipelines'] },
  { title: 'Engineering practices', items: ['Code review', 'Application security', 'Performance optimization', 'Test-driven development'] },
];

interface ProjectView {
  playUrl?: string;
  description: string;
  screenshot: string;
  alt: string;
}

export interface Project extends ProjectView {
  technologies?: string[];
  title: string;
  url: string;
  viewLabel?: string;
  additionalViews?: (Omit<ProjectView, 'description'> & { label: string; description?: string })[];
}

const backendCaption = 'A Django REST Framework API lets point-of-sale apps quote jobs and record sales.';

// Screenshot paths are relative to public/. Use absolute HTTPS URLs for project links.
export const projects: Project[] = [
  {
    title: '3D Modeling Studio Portfolio',
    description: 'Second Slice Studio lets homebuyers explore three Philippine house designs in 3D. Rotate each home, compare modeling stages, and lift the roof to see the furnished interior.',
    screenshot: 'projects/second-slice-studio.webp',
    viewLabel: 'Studio overview',
    additionalViews: [{
      label: 'Model viewer demo',
      screenshot: 'projects/second-slice-demo.webp',
      alt: 'Animated demonstration of the Second Slice Studio 3D house viewer.',
    }],
    alt: 'Second Slice Studio website showing a compact two-storey home in its 3D viewer.',
    url: 'https://second-slice-portfolio.vercel.app',
    technologies: ['Blender', 'Next.js', 'React', 'TypeScript', 'model-viewer', 'Frontend development', 'Git', 'Vercel'],
  },
  {
    title: 'Printing Business Dashboard and POS Integration',
    url: '',
    viewLabel: 'Sales dashboard',
    screenshot: 'projects/PrintTracker.webp',
    alt: 'PrintCostPro dashboard comparing monthly revenue at actual and current prices.',
    description: 'Print shops can quote jobs and track sales, material costs, and profit in one dashboard.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Recharts',
      'Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'SQLite',
      'Frontend development', 'Backend development', 'Git', 'Vercel'],
    additionalViews: [
      {
        label: 'Quote calculator',
        screenshot: 'projects/Calculator.webp',
        alt: 'Print job quote form with quantities and unit costs for gloss laminate and color ink.',
      },
      {
        label: 'Django backend',
        screenshot: 'projects/AdminOverview.webp',
        alt: 'Django administration overview listing stores, products, materials, and print jobs.',
        description: backendCaption,
      },
      {
        label: 'Staff access',
        screenshot: 'projects/AdminAccount.webp',
        alt: 'Django account editor showing staff permissions and group membership.',
        description: backendCaption,
      },
    ],
  },
  {
    title: 'Game Development',
    description: 'I develop games, design levels, and bring characters to life.',
    viewLabel: 'Four Chess · Bring the Queen Home',
    playUrl: 'https://royeti.github.io/four-chess-game/',
    screenshot: 'projects/four-chess.webp',
    alt: 'Pawn = Queen in progress on a four-by-four chessboard, with seven moves recorded.',
    url: '',
    additionalViews: [
      {
        label: 'Mantis Zero · Glasswing Scout',
        screenshot: 'projects/mantis-zero-glasswing.gif',
        alt: 'The green-armored rider jumps and turns to follow the flying Glasswing Scout across a rooftop.',
      },
      {
        label: 'Mantis Zero · Anvil Scarab',
        screenshot: 'projects/mantis-zero-scarab.gif',
        alt: 'The rider closes in on the armored Anvil Scarab and chains several blade strikes.',
      },
      {
        label: 'Mantis Zero · Black Hornet',
        screenshot: 'projects/mantis-zero-hornet.gif',
        alt: 'The rider leaps past the Black Hornet and turns to face it against the sunset skyline.',
      },
      {
        label: 'Bomb Jack · Rooftop Bomb Run',
        screenshot: 'projects/bomb-jack.gif',
        alt: 'Arcade gameplay with a character jumping between platforms lined with red bombs.',
      },
      {
        label: 'Momentum · A Precision Platformer',
        screenshot: 'projects/platformer.gif',
        alt: 'A green square character moves among white platforms and a sloping blue ramp.',
      },
      {
        label: 'Slimebound · A Pixel Platformer',
        screenshot: 'projects/slime-animation.gif',
        alt: 'A blue pixel-art slime travels across grassy platforms under a cloud-filled sky.',
      },
    ],
    technologies: ['Unity', 'C#', 'Rust', 'Blender', 'JavaScript', 'Frontend development', 'Git', 'CI/CD pipelines'],
  },
];

