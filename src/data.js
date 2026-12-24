// ===== SAARA CONTENT YAHAN EDIT KARO. Components ko touch karne ki zarurat nahi. =====
export const profile = {
  name: 'Groww Digital',
  badge: 'Taking 2 new projects this month',
  headline: ['Websites, reels', '& ads that bring', 'you customers.'],
  sub: 'Web developer, video editor, designer and marketer in one place. Fixed pricing, first draft in 2 days, and results you can measure.',
  trust: ['Free first draft', 'Fixed pricing', 'Reply in 24 hours'],
  email: 'faijanansari533@gmail.com',            // contact form isi email pe aayega
  whatsapp: '917737343788',          // country code ke saath, bina + ke
  location: 'Ajmer, Rajasthan, India',
  about: [
    'Main ek freelancer hoon jo web development, video editing, graphic design aur digital marketing ek jagah deta hai. Client ko 4 alag log dhundne nahi padte.',
    'Mera kaam simple hai: aapka brand sundar dikhe aur aapko enquiry mile. Har project deadline pe, clear communication ke saath.'
  ],
<<<<<<< HEAD
  photo: '/images/logo.jpeg',           // apni photo public/images/me.jpg me rakho
=======
  photo: '/images/me.jpg',           // apni photo public/images/me.jpg me rakho
>>>>>>> cf4fd724edfe2d6b6208ef3831afed81668c37fa
  socials: [
    { label: 'Instagram', url: '#' }, { label: 'LinkedIn', url: '#' },
    { label: 'YouTube', url: '#' }, { label: 'Behance', url: '#' }, { label: 'GitHub', url: '#' }
  ]
}

export const stats = [
  { value: 15, suffix: '+', label: 'Projects delivered' },
  { value: 8, suffix: '+', label: 'Happy clients' },
  { value: 3, suffix: ' yrs', label: 'Experience' },
  { value: 2, suffix: ' days', label: 'Avg. first draft' }
]

export const services = [
  { id: 'web', title: 'Website Development', price: 'From ₹8,000', points: ['Business and portfolio sites', 'React / Node.js web apps', 'Fast, mobile-first, SEO-ready'] },
  { id: 'video', title: 'Video Editing', price: 'From ₹500 / video', points: ['Reels and YouTube edits', 'Ads, promos, wedding films', 'Color grading, captions, sound'] },
  { id: 'design', title: 'Graphic Design', price: 'From ₹300 / post', points: ['Logo and brand kit', 'Social media creatives', 'Posters, flyers, thumbnails'] },
  { id: 'marketing', title: 'Digital Marketing', price: 'From ₹5,000 / month', points: ['Meta and Google Ads', 'Instagram page growth', 'Lead generation funnels'] }
]

// cat: web | video | design | marketing   |  img: public/images/ me file daalo (khaali chhodo to gradient dikhega)

export const projects = [
  // Website Development
  {
    id: 1,
    cat: 'web',
    title: 'Multination India',
    desc: 'Business website and e-commerce platform for ORGO cleaning products.',
<<<<<<< HEAD
    img: '/images/multination.png',
    illustrative: true,
=======
    img: '',
>>>>>>> cf4fd724edfe2d6b6208ef3831afed81668c37fa
    link: 'https://multinationindia.in'
  },
  {
    id: 2,
    cat: 'web',
    title: 'Dubai Mall Presentation',
    desc: 'Modern Dubai Mall presentation website with an interactive design.',
<<<<<<< HEAD
    img: '/images/dubai-mall.jpg',
    illustrative: true,
=======
    img: '',
>>>>>>> cf4fd724edfe2d6b6208ef3831afed81668c37fa
    link: 'https://dubai-mall-presentation.vercel.app/'
  },
  {
    id: 3,
    cat: 'web',
    title: 'E-Commerce Website',
    desc: 'Modern online shopping website with product-focused design.',
<<<<<<< HEAD
    img: '/images/ecommerce.png',
    illustrative: true,
    link: 'https://e-commerce-oqfo.vercel.app/'
  },

  {
    id: 9,
    cat: 'web',
    title: 'GKR Marble & Handicraft',
    desc: 'Business website showcasing hand-carved marble temples, pooja rooms, murtis and decorative stone creations.',
    img: '/images/gkr-marble.webp',
    link: 'https://gkrmarbleandhandicraft.vercel.app/'
  },

=======
    img: '',
    link: 'https://e-commerce-oqfo.vercel.app/'
  },

>>>>>>> cf4fd724edfe2d6b6208ef3831afed81668c37fa
  // Video Editing
  {
    id: 4,
    cat: 'video',
    title: 'Instagram Reel Project 01',
    desc: 'Instagram short-form video editing project.',
<<<<<<< HEAD
    img: '/images/reel-editing.png',
    illustrative: true,
=======
    img: '',
>>>>>>> cf4fd724edfe2d6b6208ef3831afed81668c37fa
    link: 'https://www.instagram.com/reel/Df6QNZUSNVr/?fqnt=MXQ2bzB1dmxibWFvaw=='
  },
  {
    id: 5,
    cat: 'video',
    title: 'Instagram Reel Project 02',
    desc: 'Creative Instagram reel editing and presentation.',
<<<<<<< HEAD
    img: '/images/reel-mobile.png',
    illustrative: true,
=======
    img: '',
>>>>>>> cf4fd724edfe2d6b6208ef3831afed81668c37fa
    link: 'https://www.instagram.com/reel/De9Mx0SAb_t/?knvt=MjAwM3cycGxxa2o0'
  },
  {
    id: 6,
    cat: 'video',
    title: 'Instagram Reel Project 03',
    desc: 'Short-form social media video editing project.',
<<<<<<< HEAD
    img: '/images/reel-production.png',
    illustrative: true,
=======
    img: '',
>>>>>>> cf4fd724edfe2d6b6208ef3831afed81668c37fa
    link: 'https://www.instagram.com/reel/Dd1nB1Vz9CM/?hvrq=MXVtbmp6Z3IwYWV5Mw=='
  },
  {
    id: 7,
    cat: 'marketing',
    title: 'Meta Ads Campaign',
    desc: 'Facebook and Instagram advertising campaign management and lead generation.',
<<<<<<< HEAD
    img: '/images/digital-marketing.png',
    illustrative: true,
=======
    img: '',
>>>>>>> cf4fd724edfe2d6b6208ef3831afed81668c37fa
    link: 'https://adsmanager.facebook.com/adsmanager/manage/campaigns?act=749312467658850&selected_campaign_ids=120257483330210583'
  },
  {
    id: 8,
    cat: 'web',
    title: 'Random Photos App',
    desc: 'Photo application project.',
<<<<<<< HEAD
    img: '/images/photo-app.png',
    illustrative: true,
=======
    img: '',
>>>>>>> cf4fd724edfe2d6b6208ef3831afed81668c37fa
    link: '#'
  }

]


export const process = [
  { title: 'Brief', text: 'Call ya WhatsApp pe aapki requirement samajhta hoon.' },
  { title: 'Quote', text: 'Fixed price aur timeline, kuch hidden nahi.' },
  { title: 'Build', text: 'Draft pehle dikhata hoon, feedback ke baad final.' },
  { title: 'Deliver', text: 'Files, source aur support after delivery.' }
]

export const testimonials = [
  { name: 'Client Name', role: 'Cafe Owner, Ajmer', text: 'Website 5 din me ready, aur orders next week se aane lage.' },
  { name: 'Client Name', role: 'Content Creator', text: 'Edits fast aur clean. Retention clearly better hua.' },
  { name: 'Client Name', role: 'Gym Owner', text: 'Ads se pehle mahine me hi 100+ leads mili.' }
]

// Hero ke floating proof cards: sirf SACH ke numbers daalo
export const heroProof = [
  { value: '120K', label: 'views on one product reel', color: 'var(--pink)' },
  { value: '3x', label: 'more enquiries after new website', color: 'var(--violet)' },
  { value: '180', label: 'leads in 30 days from Meta Ads', color: '#38d6c4' }
]
export const marquee = ['React Websites', 'Reels & Ads Edits', 'Logo & Branding', 'Meta & Google Ads', 'Instagram Growth', 'Thumbnails', 'Lead Funnels']
