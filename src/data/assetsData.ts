export type AssetCategory = '3D Models' | '2D Assets' | 'Textures' | 'Sound FX';

export interface AssetPackItem {
  icon: string;
  accentClass: string;
  title: string;
  description: string;
}

export interface AssetItem {
  id: string;
  title: string;
  shortTitle?: string;
  shortSubtitle: string;
  category: AssetCategory;
  categoryAccentClass: string;
  engine: 'Unity & Unreal' | 'Blender' | 'FBX / GLTF' | 'WAV Audio';
  engineLabel: string;
  price: number;
  image: string;
  imageAlt: string;
  searchKeywords: string;
  description: string;
  caseStudyBadge: string;
  caseStudyLead: string;
  specs: {
    label: string;
    labelClass: string;
    value: string;
    tabular?: boolean;
  }[];
  bottleneckTitle: string;
  bottleneckBody: string;
  workflowTitle: string;
  workflowBody: string;
  packSummaryLabel: string;
  packContents: AssetPackItem[];
}

export const STITCH_IMAGES = {
  showreelBanner:
    'https://lh3.googleusercontent.com/aida/ALJJyrAknYxLyac3AkX_7GFvIBvcOcmYKmJfPaqLwCIv63gfF2ovnw2NSQdxxfiwo8KZn8-J_nfGX_IIm3AAoj87gzW_XLwTLNjvEj-p_dP2Lsch-C6PW4skA_EmNPRufXClcrKu43U8yt_jPz_PQglAX85qI12e0aj-bfj65F938ElK9bkY7xxrCDuppZ6O5x_RxN1AxtLpsi3diNLzhiuHacKe0i2nTYS64UuFY-scLt4aUj4lTIfNqJvYzw',
  shatteredCrown:
    'https://lh3.googleusercontent.com/aida/ALJJyrBv7xLMZm3XSNM9zM0Qv6XaKoSkTPbVN2zVCeWSw21ZKZ7uH56i2fvVeZKzKkXJklDdLrIyX102y7dpHwfjU3oy85WjL6r2ZUOgdVRKllFxT1ry2-ZZ8G_9Ph8fHIpCRwyLMhziKhKhapcIp2wEmMamhIx3xqCndAAV16PoJNjg8Ku5tj-qWx-ho1y0HcBvABYCdWfizVRMvLuj5TDxNEX_wgsMHNcaw8Jsx1p8l13u950097CTa0nB8RbQJzDRI4y3',
  clockworkOwl:
    'https://lh3.googleusercontent.com/aida/ALJJyrB4XzIBz3EsG3P3_iecj9Z8AMAoeExTCsjB4pYwWijpAM1_JwAk4YLuiPdnLHYSzJ1Ur5RoGUPaIqx1T6Wby_luScDTLyDSqJe_MxulMUVBRKjZptzhKnsqRND4LrBRPmeGVOXrzJVomIvIMWLapxluRQLVGGBTW2lex9RftMaCy2Q10z9tRMPEfumuravGtjdeCfRELODkqlbtTBviv3iDvcLOoz2moktA5LxUKvWBYV15scwzzi2lmdPa7R2sZA',
  neonFable:
    'https://lh3.googleusercontent.com/aida/ALJJyrDxo34UWP78-J-j4ZU88Twz9BtY_7UN4fuKavQkJKpYlAO55GHqRgdL4TvDHBg51Ukn7FlV8MsvkyGjfUIgOL71bS1GN_AaTCl1h7oq1Z8An77QaoZoyl4IOXxyVE5_5v0V0bLtK49-dr6czbOcP0jdSuxBn7FRqRr7Tq7cpoL4Tk3oAswm-yTqkGGc1w0WGsc1r7WSzkkvPc3Yq0yIjY6kmmSvD5JD4yS_4ZwHkTs4d-KkbNuglpJw1k_tJA',
  mossHollow:
    'https://lh3.googleusercontent.com/aida/ALJJyrD25fpzSWvuMcDQO4oucDbChGBSjYKJtP5aepMtt6fiiWHFhmtYS03RwQCJmmgXCjLpMW6zLMXcYUxqZpmJoU3FSplYF01IsMILc5ZQhRr76uS9Wq6aGNnZrfNrzsvqoeGE9lUx3J1bO9ZqOqaTPdiCu9sUjdLqD1GY1arAsMB_2CbHXK5eTDCQdW69eX15FwybNee0IVZOixLnCbAT3BJJhdI1tD8JTfJtbdAO2HGaT5paFGPqbKnqu0a0kGY',
  aboutSketch:
    'https://lh3.googleusercontent.com/aida/ALJJyrBWzOAHvnvRV4xsVNPR7BVKdxwzpK3-6xgvWvINnXXSEk8q0YTguRLSHMXiGxxPpM6zb65IZ-wSLaMlAGn9V4t7yyHFDABR3Wx1ndeZ01KACpMMLZwjuUaOPvCOS6XdeRRVJZqiLer10Xu2MAXStoFHYGT9SeBgCGBxLGs95pEZxniEP4UaeXscuZp9KHvh4zRy4ECclbSYPaO52-4IfIB9c1o-eYGE6I5wg3BBGhadn5kdZATo',
};

export const ASSETS_CATALOG: AssetItem[] = [
  {
    id: 'shattered-crown',
    title: 'SHATTERED CROWN',
    shortSubtitle: '3D Environment Kit',
    category: '3D Models',
    categoryAccentClass: 'text-accent-lime',
    engine: 'Unity & Unreal',
    engineLabel: 'Unity & Unreal • Modify-able',
    price: 24,
    image: STITCH_IMAGES.shatteredCrown,
    imageAlt: 'Shattered Crown modular 3D ruin environment kit',
    searchKeywords: 'Shattered Crown 3D Environment Kit modular ruins quad topology',
    description:
      '32 snap-ready floating temple ruins with clean quad topology and customizable PBR shaders.',
    caseStudyBadge: '3D Environment Kit • Modify-able',
    caseStudyLead:
      'A modular floating-temple 3D environment kit crafted for indie action-adventure games — featuring clean quad topology, non-destructive Blender modifiers, and ready-to-drop Unity & Unreal Engine prefabs.',
    specs: [
      { label: 'Polycount', labelClass: 'text-accent-lime', value: '14.2k Tris', tabular: true },
      { label: 'Textures', labelClass: 'text-accent-sky', value: '4K PBR Maps' },
      { label: 'Formats', labelClass: 'text-dark-primary', value: 'FBX / GLTF' },
      { label: 'License', labelClass: 'text-accent-coral', value: 'Royalty-Free' },
    ],
    bottleneckTitle: 'The Indie Bottleneck',
    bottleneckBody:
      'Small game teams often buy 3D environment packs that look great in screenshots but break down in production due to messy triangulated meshes, baked-in lighting, and rigid single-piece geometry.',
    workflowTitle: 'Modify-able Quad Workflow',
    workflowBody:
      "Every pillar, ruin arch, and rune blade in Shattered Crown is modeled with clean quad topology and non-destructive bevel modifiers, letting developers swap moss density, stone wear, or emissive colors in seconds.",
    packSummaryLabel: '3 Core Asset Categories',
    packContents: [
      {
        icon: 'view_in_ar',
        accentClass: 'text-accent-sky',
        title: '32 Modular 3D Pieces',
        description:
          'Snap-aligned floating island cliffs, temple arches, carved pillars, and the hero rune sword rig ready for level grayboxing and final dressing.',
      },
      {
        icon: 'texture',
        accentClass: 'text-accent-lime',
        title: 'Customizable PBR Maps',
        description:
          "Separate Albedo, Normal, Roughness, and Emissive Rune masks so you can re-tint ancient stone or moss to match your game's palette.",
      },
      {
        icon: 'graphic_eq',
        accentClass: 'text-accent-coral',
        title: 'Copyright-Free Sound FX',
        description:
          '12 seamless WAV audio loops including high-altitude wind ambience, ancient stone rumble, and glowing rune hums for commercial use.',
      },
    ],
  },
  {
    id: 'clockwork-owl',
    title: 'CLOCKWORK OWL',
    shortSubtitle: 'Modify-able 3D Model',
    category: '3D Models',
    categoryAccentClass: 'text-accent-lime',
    engine: 'Blender',
    engineLabel: 'Blender (.blend) • 12.8k Tris',
    price: 18,
    image: STITCH_IMAGES.clockworkOwl,
    imageAlt: 'Clockwork Owl modify-able 3D character model',
    searchKeywords: 'Clockwork Owl Modify-able 3D Model rigged steampunk companion',
    description:
      'Rigged steampunk companion character with swappable brass gears and non-destructive Blender modifiers.',
    caseStudyBadge: 'Modify-able 3D Character • Rigged',
    caseStudyLead:
      'A fully rigged mechanical owl companion modeled for indie RPGs and platformers — built with clean quad edge loops, non-destructive gear arrays, and modular wing plates.',
    specs: [
      { label: 'Polycount', labelClass: 'text-accent-lime', value: '12.8k Tris', tabular: true },
      { label: 'Rigging', labelClass: 'text-accent-sky', value: 'IK/FK Rig' },
      { label: 'Formats', labelClass: 'text-dark-primary', value: 'BLEND / FBX' },
      { label: 'License', labelClass: 'text-accent-coral', value: 'Royalty-Free' },
    ],
    bottleneckTitle: 'Rigid Character Rigs',
    bottleneckBody:
      'Pre-built companion models rarely allow easy silhouette swaps or armor customization without breaking bone weights and UV seams.',
    workflowTitle: 'Swappable Gear & Feather Layers',
    workflowBody:
      'Clockwork Owl separates outer brass plating, clockwork escapement gears, and glowing optic lenses into non-destructive collections ready for quick re-skinning.',
    packSummaryLabel: '3 Core Asset Categories',
    packContents: [
      {
        icon: 'deployed_code',
        accentClass: 'text-accent-sky',
        title: 'Rigged Character Mesh',
        description:
          'Game-ready armature with 6 idle, hover, and wing-flap animation clips exported cleanly for Unity Humanoid and Unreal.',
      },
      {
        icon: 'tune',
        accentClass: 'text-accent-lime',
        title: 'Modifiable Gear Kit',
        description:
          '14 interchangeable cogs, visor lenses, and brass crest attachments with clean UV islands for instant color swaps.',
      },
      {
        icon: 'graphic_eq',
        accentClass: 'text-accent-coral',
        title: 'Clockwork Audio FX',
        description:
          '8 royalty-free ticking, brass latch, and mechanical wing-whir WAV effects included in the download.',
      },
    ],
  },
  {
    id: 'neon-fable',
    title: 'NEON FABLE',
    shortSubtitle: '2D Assets & Sprites',
    category: '2D Assets',
    categoryAccentClass: 'text-accent-sky',
    engine: 'Unity & Unreal',
    engineLabel: 'Unity & Unreal • PNG / PSD',
    price: 16,
    image: STITCH_IMAGES.neonFable,
    imageAlt: 'Neon Fable 2D game art and sprite pack',
    searchKeywords: 'Neon Fable 2D Assets Sprites cyberpunk character backgrounds',
    description:
      'Layered cyberpunk parallax backgrounds, animated character sprites, and modular UI dialogue frames.',
    caseStudyBadge: '2D Game Assets • Layered PSD & PNG',
    caseStudyLead:
      'A high-contrast stylized 2D sprite and environment bundle designed for side-scrollers and narrative adventure games, delivered with separated PSD layers for effortless recoloring.',
    specs: [
      { label: 'Sprites', labelClass: 'text-accent-lime', value: '48 Sheets', tabular: true },
      { label: 'Resolution', labelClass: 'text-accent-sky', value: '4K Layered' },
      { label: 'Formats', labelClass: 'text-dark-primary', value: 'PNG / PSD' },
      { label: 'License', labelClass: 'text-accent-coral', value: 'Royalty-Free' },
    ],
    bottleneckTitle: 'Flat Flattened Sprite Packs',
    bottleneckBody:
      'Most 2D packs ship only flattened PNG sheets, forcing indie teams to repaint backgrounds from scratch if they need different lighting or skyline depth.',
    workflowTitle: 'Non-Destructive Layer Hierarchy',
    workflowBody:
      'Neon Fable includes organized PSD source files with isolated foreground props, emissive neon signage layers, and 5-plane parallax cityscapes.',
    packSummaryLabel: '3 Core Asset Categories',
    packContents: [
      {
        icon: 'brush',
        accentClass: 'text-accent-sky',
        title: 'Animated Sprite Sheets',
        description:
          'Idle, run, dash, and dialogue portrait states exported as crisp sprite atlases with pivot guides.',
      },
      {
        icon: 'layers',
        accentClass: 'text-accent-lime',
        title: '5-Layer Parallax Scenes',
        description:
          'Seamless horizontal streetscapes with adjustable fog, neon sign glow, and rooftop silhouettes.',
      },
      {
        icon: 'widgets',
        accentClass: 'text-accent-coral',
        title: 'Modular UI Dialogue Kit',
        description:
          '9-slice dialogue boxes, portrait frames, and inventory icons built for rapid UI assembly.',
      },
    ],
  },
  {
    id: 'moss-hollow',
    title: 'MOSS HOLLOW PBR',
    shortTitle: 'MOSS HOLLOW',
    shortSubtitle: 'Textures & Sound FX',
    category: 'Textures',
    categoryAccentClass: 'text-dark-primary',
    engine: 'Unity & Unreal',
    engineLabel: 'Unity & Unreal • 4K Maps',
    price: 14,
    image: STITCH_IMAGES.mossHollow,
    imageAlt: 'Moss Hollow stylized PBR textures pack',
    searchKeywords: 'Moss Hollow PBR Textures forest stone wood tileable 4K maps',
    description:
      '24 seamless stylized 4K PBR texture sets (moss, bark, cobblestone, warm lantern glass) with color masks.',
    caseStudyBadge: 'Stylized PBR Textures • 4K Seamless',
    caseStudyLead:
      'Hand-crafted stylized 4K seamless material sets paired with atmospheric woodland sound FX — built so indie devs can tweak moss tint, roughness, and dampness directly inside engine shaders.',
    specs: [
      { label: 'Materials', labelClass: 'text-accent-lime', value: '24 Sets', tabular: true },
      { label: 'Resolution', labelClass: 'text-accent-sky', value: '4096 x 4096' },
      { label: 'Channels', labelClass: 'text-dark-primary', value: 'ORM + Mask' },
      { label: 'License', labelClass: 'text-accent-coral', value: 'Royalty-Free' },
    ],
    bottleneckTitle: 'Repetitive Tiling Seams',
    bottleneckBody:
      'Unbalanced PBR maps create jarring tiling grids across large forest floors and stone walls when stretched across indie level geometry.',
    workflowTitle: 'Mask-Driven Stylized Materials',
    workflowBody:
      'Each Moss Hollow material ships with Albedo, Normal, Height, Ambient Occlusion, Roughness, and an RGB tint mask for quick biome shifts.',
    packSummaryLabel: '3 Core Asset Categories',
    packContents: [
      {
        icon: 'texture',
        accentClass: 'text-accent-sky',
        title: '24 Tileable 4K Materials',
        description:
          'Forest moss, mossy flagstones, ancient timber, wet slate, and warm lantern glass prepared for URP, HDRP, and Unreal.',
      },
      {
        icon: 'palette',
        accentClass: 'text-accent-lime',
        title: 'RGB Biome Tint Masks',
        description:
          'Shift seasonal moss hues from spring lime to autumn amber without re-exporting a single texture map.',
      },
      {
        icon: 'graphic_eq',
        accentClass: 'text-accent-coral',
        title: 'Woodland SFX Bonus',
        description:
          '10 copyright-free footstep, rustling leaf, and gentle creek ambience loops ready for immediate drop-in.',
      },
    ],
  },
  {
    id: 'citadel-dusk',
    title: 'CITADEL DUSK',
    shortSubtitle: '3D Skyline Bundle',
    category: '3D Models',
    categoryAccentClass: 'text-accent-lime',
    engine: 'FBX / GLTF',
    engineLabel: 'FBX / GLTF • Bundle',
    price: 28,
    image: STITCH_IMAGES.showreelBanner,
    imageAlt: 'Citadel Dusk modular 3D skyline kit',
    searchKeywords: 'Citadel Dusk 3D Skyline Props sci-fi buildings modular bundle',
    description:
      'Low-poly stylized cityscape towers, airships, and cliffside props optimized for indie adventure games.',
    caseStudyBadge: '3D Skyline Bundle • FBX / GLTF',
    caseStudyLead:
      'An expansive low-poly skyline and airship architectural bundle designed for stylized open-vista levels, featuring shared trim sheets and LOD-ready silhouette towers.',
    specs: [
      { label: 'Prefabs', labelClass: 'text-accent-lime', value: '54 Props', tabular: true },
      { label: 'Shader', labelClass: 'text-accent-sky', value: 'Trim Sheet' },
      { label: 'Formats', labelClass: 'text-dark-primary', value: 'FBX / GLTF' },
      { label: 'License', labelClass: 'text-accent-coral', value: 'Royalty-Free' },
    ],
    bottleneckTitle: 'Draw-Call Heavy Vista Meshes',
    bottleneckBody:
      'Distant skyline buildings often bloat frame budgets with dozens of unique materials per tower.',
    workflowTitle: 'Unified Trim-Sheet Architecture',
    workflowBody:
      'Citadel Dusk packs 54 modular towers, bridges, and airship hulls onto 2 shared stylized trim sheets for crisp 120 FPS vistas.',
    packSummaryLabel: '3 Core Asset Categories',
    packContents: [
      {
        icon: 'apartment',
        accentClass: 'text-accent-sky',
        title: '54 Modular Skyline Props',
        description:
          'Towers, arched viaducts, cliff spires, and dock cranes built on a 2m snap grid.',
      },
      {
        icon: 'texture',
        accentClass: 'text-accent-lime',
        title: 'Shared 4K Trim Sheets',
        description:
          'Ultra-lightweight material setup with customizable window glow and weather grime masks.',
      },
      {
        icon: 'air',
        accentClass: 'text-accent-coral',
        title: 'Airship & Wind Ambience',
        description:
          'Rigged airship propellers plus 8 royalty-free wind and rigging creak audio clips.',
      },
    ],
  },
  {
    id: 'ancient-ruins-sfx',
    title: 'ANCIENT RUINS SFX',
    shortSubtitle: 'Royalty-Free WAV Pack',
    category: 'Sound FX',
    categoryAccentClass: 'text-accent-coral',
    engine: 'WAV Audio',
    engineLabel: 'WAV Audio • Royalty-Free',
    price: 12,
    image: STITCH_IMAGES.shatteredCrown,
    imageAlt: 'Ancient Ruins copyright-free sound FX pack',
    searchKeywords: 'Ancient Ruins SFX Pack copyright-free sound effects ambience',
    description:
      '36 copyright-free WAV loops and one-shots: wind gusts, stone mechanisms, rune chimes, and UI clicks.',
    caseStudyBadge: 'Copyright-Free Sound FX • 24-bit WAV',
    caseStudyLead:
      'A curated 36-file royalty-free audio pack engineered for fantasy ruins, puzzle mechanisms, and atmospheric indie menus — 100% cleared for commercial Steam, Itch.io, and mobile releases.',
    specs: [
      { label: 'Audio Clips', labelClass: 'text-accent-lime', value: '36 Files', tabular: true },
      { label: 'Quality', labelClass: 'text-accent-sky', value: '48kHz / 24-bit' },
      { label: 'Format', labelClass: 'text-dark-primary', value: 'WAV Stereo' },
      { label: 'License', labelClass: 'text-accent-coral', value: 'Royalty-Free' },
    ],
    bottleneckTitle: 'Licensing Uncertainty for Indies',
    bottleneckBody:
      'Piecing together free sound clips from mixed sources often introduces copyright strikes, volume mismatches, and audible loop clicks.',
    workflowTitle: 'Mastered & Seamlessly Looped',
    workflowBody:
      'Every ambience bed and stone door grind is loudness-normalized (-14 LUFS) with zero-crossing loop points for instant drag-and-drop integration.',
    packSummaryLabel: '3 Core Audio Categories',
    packContents: [
      {
        icon: 'air',
        accentClass: 'text-accent-sky',
        title: '12 Seamless Ambiences',
        description:
          'High-altitude temple winds, cavern resonance, and distant stone echoes ready for FMOD or Unity Audio.',
      },
      {
        icon: 'graphic_eq',
        accentClass: 'text-accent-lime',
        title: '14 Stone & Rune Impacts',
        description:
          'Sliding monolith doors, rune activation hums, and crystalline chime feedback cues.',
      },
      {
        icon: 'touch_app',
        accentClass: 'text-accent-coral',
        title: '10 Tactile UI Sounds',
        description:
          'Carved slate clicks, inventory equips, and quest chime effects for crisp menu feel.',
      },
    ],
  },
];

export const FEATURED_PORTFOLIO_IDS = [
  'shattered-crown',
  'clockwork-owl',
  'neon-fable',
  'moss-hollow',
];
