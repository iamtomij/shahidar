// ===== EDIT EVERYTHING HERE. Replace [PLACEHOLDER] text and image paths with real content. =====
// Put images in /public/images and refer to them as "/images/file.jpg".

export const site = {
  name: 'SHAHIDAR',
  whatsapp: '880177304428',
  whatsappDisplay: '+880 1773-04428',
  cvUrl: '/cv/Shahidar-CV.pdf', // replace the file in /public/cv
  facebook: 'https://www.facebook.com/shahidar28',   // [PLACEHOLDER] add real profile URL
  pinterest: 'https://in.pinterest.com/shahidar2889/', // [PLACEHOLDER] add real profile URL
  tagline: 'Denim laser design and laser production, done with precision.',
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const hero = {
  title: 'MD. SHAHIDAR RAHMAN',
  subtitle: 'DENIM LASER SPECIALIST DESIGNER (MANAGER)',
  intro:
    'Expertise in My Core Streights Dry process development through laser • Advanced laser design & R & D Product development and graphics design • Converting manual dry - process designs into laser• designs Software proficiency: Photoshop, Illustrator, Corel • Draw, CLO 3D, and all A1 - based graphic tools',
image: '/images/hero.jpg', // portrait or Jeanologia machine photo
  highlights: ['Denim Laser Design', 'Photoshop Artwork', 'Direct Laser Printing', 'Laser Machine Management'],
}

export const about = {
  image: '/images/portrait.jpg',
  paragraphs: [
    'I am a professional Denim Laser Design Specialist with over 15 years of solid experience in the denim industry.',
    'I have hands-on experience in denim laser artwork development, production execution, wash compatibility, and quality optimization. I understand both the creative and technical sides of laser design, ensuring designs are not only visually strong but also production-friendly.',
  ],
  companiesTitle: 'Worked with some of the most reputed garment groups in Bangladesh',
  companies: [
    'Dekko Legacy Group',
    'ABA Group',
    'Mahmud Group',
    'Sharmin Group',
    'Ha-Meem Group',
    'Natural Group',
    'M&J Group',
  ],
 facts: [
  { label: 'Industry', value: 'Denim garment manufacturing, Bangladesh' },
  { label: 'Core skills', value: 'Denim laser artwork, Photoshop design, Jeanologia laser machine operation' },
  { label: 'Career objective', value: 'To work with an international denim manufacturer or brand, applying my laser design and production expertise to deliver creative, production-friendly denim.' },
],
}

export const designCategories = ['Laser Artwork', 'Wash Effect', 'Graphic Design']
export const designs = [
  { category: 'Laser Artwork', image: '/images/design-1.jpg',  },
  { category: 'Wash Effect', image: '/images/design-2.jpg', },
  { category: 'Graphic Design', image: '/images/design-3.jpg', },
  { category: 'Laser Artwork', image: '/images/design-4.jpg', },
  { category: 'Wash Effect', image: '/images/design-5.jpg', },
  { category: 'Whisker Effect', image: '/images/design-6.jpg',},
  { category: 'Whisker Effect', image: '/images/design-7.jpg',},
  { category: 'Whisker Effect', image: '/images/design-8.jpg',},
  { category: 'Whisker Effect', image: '/images/design-9.jpg',},


]

// Use EITHER youtube (the video ID, e.g. "dQw4w9WgXcQ") OR file (e.g. "/videos/print-1.mp4").
export const videos = [
  {
  title: 'Direct Laser Print on Denim Fabric',
  // description: 'Direct laser printing of a floral pattern on indigo denim.',
  thumbnail: '/images/video-1.jpg',   // file-er khetre thumbnail dewa dorkar
  youtube: '',
  file: '/videos/print-1.mp4',
},

{
  title: 'Direct Laser Print on Denim Fabric',
  // description: 'Direct laser printing of a floral pattern on indigo denim.',
  thumbnail: '/images/video-2.jpg',   // file-er khetre thumbnail dewa dorkar
  youtube: '',
  file: '/videos/print-2.mp4',
},

{
  title: 'Direct Laser Print on Denim Fabric',
  // description: 'Direct laser printing of a floral pattern on indigo denim.',
  thumbnail: '/images/video-3.jpg',   // file-er khetre thumbnail dewa dorkar
  youtube: '',
  file: '/videos/print-3.mp4',
},


]

export const galleryCategories = [
  'All', 'Denim Expo', 'Buyer Meetings', 'Networking', 'Factory Visits', 'Laser Operations', 'Industry Events',
]
export const gallery = [
  { src: '/images/gallery-1.jpg', category: 'Denim Expo', caption: '[EDIT: caption, event and year]' },
  { src: '/images/gallery-2.jpg', category: 'Buyer Meetings', caption: '[EDIT: caption]' },
  { src: '/images/gallery-3.jpg', category: 'Networking', caption: '[EDIT: caption]' },
  { src: '/images/gallery-4.jpg', category: 'Factory Visits', caption: '[EDIT: caption]' },
  { src: '/images/gallery-5.jpg', category: 'Laser Operations', caption: '[EDIT: caption]' },
  { src: '/images/gallery-6.jpg', category: 'Industry Events', caption: '[EDIT: caption]' },
]

// Add `level: 0-100` ONLY when you have a real skill level. Without it, no bar is shown.
export const skills = [
  { icon: 'laser', title: 'Jeanologia Laser Machine Operation', text: 'Setting up and running Jeanologia laser machines for denim finishing.' },
  { icon: 'pen', title: 'Denim Laser Designing', text: 'Artwork prepared specifically for laser engraving on denim.' },
  { icon: 'ps', title: 'Adobe Photoshop', text: 'Pattern, wash and graphic artwork built in Photoshop.' },
  { icon: 'layers', title: 'Denim Artwork Development', text: 'Turning buyer references into production-ready artwork.' },
  { icon: 'print', title: 'Direct Laser Printing', text: 'Printing designs straight onto fabric with laser technology.' },
  { icon: 'drop', title: 'Denim Wash Effects', text: 'Whiskers, fades, vintage and used-look effects.' },
  { icon: 'manage', title: 'Laser Production Management', text: 'Planning, quality control and output of the laser department.' },
  { icon: 'spark', title: 'Creative Design Development', text: 'New concepts and trend-led ideas for denim collections.' },
  

]



// Latest job upore. `current: true` dile "Present" badge dekhabe.
export const experience = [
  {
    company: 'Dekko Legacy Group',
    designation: 'Manager',
    period: '2025 – Present',
    duration: '',          // optional, e.g. '3 months'
    current: true,
    description: 'Key responsibilities: *Lead Laser Development Team, *Buyer Sample Development, *Production Planning, *Laser Parameter Optimization, *Production Risk Analysis, *Team Management',
  },
  {
    company: 'ABA Group',
    designation: 'Senior Manager',
    period: '2023 – 2025',
    duration: '',
    current: false,
  },
  {
    company: 'Mahmud Group',
    designation: 'Manager',
    period: '2020 – 2023',
    duration: '',
    current: false,
  },
  {
    company: 'Sharmin Group',
    designation: 'Manager',
    period: '2017 – 2020',
    duration: '',
    current: false,
  },
  {
    company: 'Ha-Meem Group',
    designation: 'Designer',
    period: '2015 – 2017',
    duration: '',
    current: false,
  },
  {
    company: 'Natural Group',
    designation: 'Designer',
    period: '2013 – 2015',
    duration: '',
    current: false,
  },
  {
    company: 'M&J Group',
    designation: 'Ass. Co-ordinator',
    period: '2011 – 2013',
    duration: '',
    current: false,
  },
]



export const education = [
  {
    degree: 'BSc in Computer Science & Engineering',
    institution: 'City University',
    department: 'CSE',
    session: '17-18',
    // certifications: '[EDIT: Relevant certifications]',
  },

  {
    degree: 'Diploma in Computer Science & Technology',
    institution: 'BBAPI',
    department: 'CST',
    session: '11-12',
    // training: 'Web & Softwere',
    // certifications: '[EDIT: Relevant certifications]',
  },

  
]
// institution ar year faka ('') rakhle site-e dekhabe na. Jani hole likhe din.
export const trainings = [
  { title: 'Graphics Design', institution: '', year: '' },
  { title: 'Merchandising', institution: '', year: '' },
  { title: 'Fashion Design', institution: '', year: '' },
  { title: 'Web & Software Development', institution: '', year: '' },
  { title: 'CCNA (Cisco Certified Network Associate)', institution: '', year: '' },
  { title: 'Digital Marketing', institution: '', year: '' },
]