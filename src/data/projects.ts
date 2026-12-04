export interface Project {
  id: string
  title: string
  category: string
  subtitle: string
  tags: string[]
  description: string
  accentColor: 'orange' | 'purple'
  year: string
  liveUrl: string
  media: ProjectMedia[]
}

export interface ProjectMedia {
  type: 'image' | 'video'
  publicId: string
  alt: string
  desc: string
}

export const PROJECTS: Project[] = [
  {
    id: 'vega-miti',
    title: 'Vega Miti',
    category: 'River Discharge Intelligence',
    subtitle: 'River Discharge Intelligence',
    tags: ['River intelligence', 'Data visualization', 'Live website'],
    description:
      'Explore the Vega Miti river discharge intelligence website directly in the interactive preview.',
    accentColor: 'purple',
    year: 'Live',
    liveUrl: 'https://vega-miti.vercel.app/',
    media: [],
  },
  {
    id: 'ink-and-post',
    title: 'Ink&Post',
    category: 'Blog Application',
    subtitle: 'A space to read & write',
    tags: ['Blog application', 'Live website'],
    description:
      'Explore the Ink&Post blog application directly in the interactive preview.',
    accentColor: 'orange',
    year: 'Live',
    liveUrl: 'https://blog-application-hr1k.onrender.com/',
    media: [],
  },
]

export const media: ProjectMedia[] = [
  {
    type: 'video',
    publicId: 'VID-20261109-WA0005',
    alt: 'Tagline-Thread Brand Introduction',
    desc:'Tagline-Thread promotional reel featuring a keyboard typing sequence, Instagram brand profile showcase, and animated logo reveal.'
  },
  {
    type: 'image',
    publicId: 'IMG-20261202-WA0025',
    alt: 'Wi-Fi Expectations',
    desc:'3D animated Wi-Fi router and connected devices humorously struggling with internet speed and user expectations in a neon-lit workspace.'
  },
  {
    type: 'image',
    publicId: 'IMG-20261202-WA0028',
    alt: 'Trailer vs Reality',
    desc:'3D animated cinema scene illustrating the gap between movie trailer expectations and the actual viewing experience.'
  },
  {
    type: 'image',
    publicId: 'IMG-20261202-WA0027',
    alt: 'Internet on Vacation',
    desc:'3D animated internet devices taking a tropical beach vacation, humorously depicting a network outage and digital downtime.'
  },
]