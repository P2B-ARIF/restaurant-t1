import { createClient } from '@sanity/client'
import * as dotenv from 'dotenv'
import path from 'path'

dotenv.config({ path: path.resolve(process.cwd(), '.env.local') })

// ── Client (needs write token) ─────────────────────────────
const token = process.env.SANITY_API_WRITE_TOKEN

if (!token) {
  console.error('\n❌ Error: SANITY_API_WRITE_TOKEN is missing from .env.local')
  console.log('Please add it to your .env.local file to seed the database.')
  console.log('You can create a token in your Sanity project settings (API tab -> Tokens).\n')
  process.exit(1)
}

const client = createClient({
  projectId:  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset:    process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
  apiVersion: '2025-01-01',
  token:      token,  // needs write access
  useCdn:     false,
})

// ── Helpers ────────────────────────────────────────────────
function slug(str: string) {
  return str.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '')
}

// Upload image from URL to Sanity and return asset reference
async function uploadImage(imageUrl: string, filename: string) {
  try {
    console.log(`  ..uploading ${filename}`)
    const response = await fetch(imageUrl)
    if (!response.ok) throw new Error(`Fetch failed with status ${response.status}`)
    
    const buffer   = Buffer.from(await response.arrayBuffer())
    const asset    = await client.assets.upload('image', buffer, {
      filename,
      contentType: response.headers.get('content-type') ?? 'image/jpeg',
    })
    return {
      _type:  'image',
      asset: { _type: 'reference', _ref: asset._id },
    }
  } catch (err) {
    console.warn(`  ⚠ Could not upload image: ${filename}. Error: ${err instanceof Error ? err.message : String(err)}`)
    return null
  }
}

// ── Placeholder image URLs (Unsplash — free to use) ───────
const IMAGES = {
  hero:        'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920',
  about:       'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=900',
  chef:        'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800',
  quoteBg:     'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920',
  ctaBg:       'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920',
  teamLeila:   'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600',
  teamRashid:  'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=600',
  teamMia:     'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=600',
  teamTariq:   'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600',
  menu: {
    shakshuka:     'https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=600',
    avocadoToast:  'https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=600',
    eggsRoyale:    'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=600',
    burrataSalad:  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600',
    duckSandwich:  'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600',
    salmonTartine: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600',
    chickenThigh:  'https://images.unsplash.com/photo-1598103442097-8b74394b95c3?w=600',
    misoCod:       'https://images.unsplash.com/photo-1559847844-5315695dadae?w=600',
    mushRisotto:   'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600',
    burger:        'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600',
    cremeBrulee:   'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=600',
    spritz:        'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600',
    coldBrew:      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600',
    trufflePasta:  'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600',
    tomatoTart:    'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600',
  },
  gallery: {
    space1:  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200',
    space2:  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
    space3:  'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1200',
    space4:  'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800',
    food1:   'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=1200',
    food2:   'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800',
    food3:   'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800',
    food4:   'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1200',
    food5:   'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800',
    food6:   'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800',
    people1: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800',
    people2: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=1200',
  },
}

// ══════════════════════════════════════════════════════════
// SEED FUNCTIONS
// ══════════════════════════════════════════════════════════

async function seedRestaurantInfo() {
  console.log('\n📍 Seeding restaurantInfo...')

  const heroImg    = await uploadImage(IMAGES.hero,    'hero.jpg')
  const chefImg    = await uploadImage(IMAGES.chef,    'chef.jpg')
  const quoteBgImg = await uploadImage(IMAGES.quoteBg, 'quote-bg.jpg')

  await client.createOrReplace({
    _id:   'restaurantInfo',
    _type: 'restaurantInfo',

    name:        'Verdure Bistro',
    tagline:     'Seasonal. Soulful. Simple.',
    description: 'A contemporary bistro in the heart of Dhaka, where every plate tells the story of the season. We source fresh, local ingredients daily and cook with honesty.',
    established: '2021',
    phone:       '+880 1800-456789',
    email:       'hello@verdurebistro.com',
    address:     '47 Banani Road 11\nDhaka 1213, Bangladesh',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.4849!2d90.4043!3d23.7944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDQ3JzQwLjAiTiA5MMKwMjQnMTUuNCJF!5e0!3m2!1sen!2sbd!4v1620000000000!5m2!1sen!2sbd',

    dresscode:          'Smart casual. We welcome everyone \u2014 dress comfortably.',
    cancellationPolicy: 'Cancellations accepted up to 2 hours before reservation. Groups of 6+ require 24-hour notice.',
    largeGroupNote:     'Groups of 10 or more? Please call us directly.',

    availableTimeSlots: [
      '12:00', '12:30', '13:00', '13:30',
      '14:00', '14:30', '18:00', '18:30',
      '19:00', '19:30', '20:00', '20:30',
      '21:00', '21:30',
    ],
    closedDays: ['Monday', 'Tuesday'],

    logo: heroImg ?? undefined,

    businessHours: [
      { _key: 'mon', day: 'Monday',    isClosed: true,  openTime: '',      closeTime: ''      },
      { _key: 'tue', day: 'Tuesday',   isClosed: true,  openTime: '',      closeTime: ''      },
      { _key: 'wed', day: 'Wednesday', isClosed: false, openTime: '12:00', closeTime: '22:00' },
      { _key: 'thu', day: 'Thursday',  isClosed: false, openTime: '12:00', closeTime: '22:00' },
      { _key: 'fri', day: 'Friday',    isClosed: false, openTime: '11:00', closeTime: '23:00' },
      { _key: 'sat', day: 'Saturday',  isClosed: false, openTime: '11:00', closeTime: '23:00' },
      { _key: 'sun', day: 'Sunday',    isClosed: false, openTime: '11:00', closeTime: '21:00' },
    ],

    socialLinks: [
      { _key: 'ig', platform: 'instagram', url: 'https://instagram.com/verdurebistro', handle: '@verdurebistro' },
      { _key: 'fb', platform: 'facebook',  url: 'https://facebook.com/verdurebistro', handle: 'Verdure Bistro' },
    ],

    stats: [
      { _key: 's1', value: '45+',   label: 'Seasonal Dishes'  },
      { _key: 's2', value: '3',     label: 'Years Serving Dhaka' },
      { _key: 's3', value: '8000+', label: 'Happy Guests'     },
      { _key: 's4', value: '100%',  label: 'Fresh Every Day'  },
    ],

    features: [
      { _key: 'f1', number: '01', title: 'Farm Fresh',       description: 'Every ingredient sourced fresh daily from local farms and markets.' },
      { _key: 'f2', number: '02', title: 'Honest Cooking',   description: 'Simple techniques, quality produce. No shortcuts, no pretense.'     },
      { _key: 'f3', number: '03', title: 'Seasonal Always',  description: 'Our menu changes weekly based on what is fresh and in season.'       },
    ],

    chefQuote: {
      quoteText:       'Food is memory. Every plate we send out is a small story \u2014 of the farm it came from, the hands that grew it, and the kitchen that loved it.',
      author:          'Leila Hossain',
      role:            'Head Chef & Co-founder',
      chefImage:       chefImg ?? undefined,
      backgroundImage: quoteBgImg ?? undefined,
    },
  })

  console.log('\u2705 restaurantInfo seeded')
}

async function seedMenuCategories() {
  console.log('\n📂 Seeding menu categories...')

  const categories = [
    { _id: 'cat-breakfast', name: 'Breakfast',  emoji: '\uD83C\uDF73', description: 'Morning plates done right',    order: 1 },
    { _id: 'cat-starters',  name: 'Starters',   emoji: '\uD83E\uDD57', description: 'Light bites to begin',        order: 2 },
    { _id: 'cat-mains',     name: 'Mains',       emoji: '\uD83C\uDF7D\uFE0F', description: 'Hearty seasonal dishes',      order: 3 },
    { _id: 'cat-desserts',  name: 'Desserts',    emoji: '\uD83C\uDF6E', description: 'Sweet endings',               order: 4 },
    { _id: 'cat-drinks',    name: 'Drinks',      emoji: '\uD83E\uDD42', description: 'Crafted beverages & cocktails',order: 5 },
  ]

  for (const cat of categories) {
    await client.createOrReplace({
      _type:    'menuCategory',
      _id:      cat._id,
      name:     cat.name,
      slug:     { _type: 'slug', current: slug(cat.name) },
      emoji:    cat.emoji,
      description: cat.description,
      order:    cat.order,
      isActive: true,
    })
    console.log(`  \u2713 ${cat.emoji} ${cat.name}`)
  }
}

async function seedMenuItems() {
  console.log('\n🥘 Seeding menu items...')

  const items = [
    // Breakfast
    {
      _id: 'dish-shakshuka', name: 'Shakshuka', imgKey: 'shakshuka',
      catId: 'cat-breakfast', price: 450,
      description: 'Middle Eastern spiced tomato sauce, poached eggs, crumbled feta, sourdough toast',
      tags: ['vegetarian', 'seasonal'], featured: true, order: 1,
    },
    {
      _id: 'dish-avo-toast', name: 'Avocado Toast Elevated', imgKey: 'avocadoToast',
      catId: 'cat-breakfast', price: 520,
      description: 'Smashed avocado, heirloom tomatoes, dukkah, pickled red onion, soft-boiled egg',
      tags: ['vegan', 'new'], featured: false, order: 2,
    },
    {
      _id: 'dish-eggs-royale', name: 'Eggs Royale', imgKey: 'eggsRoyale',
      catId: 'cat-breakfast', price: 680,
      description: 'House-cured salmon, poached eggs, hollandaise, toasted brioche, micro herbs',
      tags: ['signature'], featured: true, order: 3,
    },

    // Starters
    {
      _id: 'dish-burrata', name: 'Burrata Garden Salad', imgKey: 'burrataSalad',
      catId: 'cat-starters', price: 580,
      description: 'Creamy burrata, heritage tomatoes, fresh basil, aged balsamic, olive oil',
      tags: ['vegetarian', 'seasonal'], featured: true, order: 1,
    },
    {
      _id: 'dish-duck-sandwich', name: 'Confit Duck Tartine', imgKey: 'duckSandwich',
      catId: 'cat-starters', price: 720,
      description: 'Slow-cooked duck confit, fig jam, arugula, pickled walnut, sourdough',
      tags: ['chefs-special'], featured: false, order: 2,
    },
    {
      _id: 'dish-salmon-tartine', name: 'Smoked Salmon Tartine', imgKey: 'salmonTartine',
      catId: 'cat-starters', price: 650,
      description: 'Cold-smoked salmon, whipped cream cheese, cucumber, dill, capers, rye',
      tags: ['new'], featured: false, order: 3,
    },

    // Mains
    {
      _id: 'dish-chicken', name: 'Pan-Roasted Chicken Thigh', imgKey: 'chickenThigh',
      catId: 'cat-mains', price: 980,
      description: 'Free-range chicken, roasted root vegetables, sage butter jus, grain mustard',
      tags: ['seasonal', 'signature'], featured: true, order: 1,
    },
    {
      _id: 'dish-cod', name: 'Miso Glazed Cod', imgKey: 'misoCod',
      catId: 'cat-mains', price: 1150,
      description: 'White miso, sake-marinated cod, edamame pur\u00E9e, pickled daikon, sesame oil',
      tags: ['chefs-special', 'new'], featured: true, order: 2,
    },
    {
      _id: 'dish-risotto', name: 'Wild Mushroom Risotto', imgKey: 'mushRisotto',
      catId: 'cat-mains', price: 850,
      description: 'Porcini, shiitake, oyster mushrooms, aged parmesan, truffle oil, fresh thyme',
      tags: ['vegetarian', 'signature'], featured: true, order: 3,
    },
    {
      _id: 'dish-burger', name: 'Grass-Fed Bistro Burger', imgKey: 'burger',
      catId: 'cat-mains', price: 880,
      description: '200g grass-fed beef, aged cheddar, caramelised onion, house pickles, brioche',
      tags: ['popular'], featured: false, order: 4,
    },

    // Desserts
    {
      _id: 'dish-brulee', name: 'Vanilla Cr\u00E8me Br\u00FBl\u00E9e', imgKey: 'cremeBrulee',
      catId: 'cat-desserts', price: 380,
      description: 'Classic Madagascar vanilla custard, caramelised sugar crust, seasonal berries',
      tags: ['vegetarian', 'signature'], featured: true, order: 1,
    },
    {
      _id: 'dish-truffle-pasta', name: 'Chocolate Truffle Tart', imgKey: 'trufflePasta',
      catId: 'cat-desserts', price: 420,
      description: '70% dark chocolate ganache, hazelnut praline, fleur de sel, vanilla cream',
      tags: ['vegetarian', 'new'], featured: false, order: 2,
    },
    {
      _id: 'dish-tomato-tart', name: 'Seasonal Fruit Tart', imgKey: 'tomatoTart',
      catId: 'cat-desserts', price: 360,
      description: 'Almond frangipane, pastry cream, seasonal fruits, apricot glaze',
      tags: ['vegetarian', 'seasonal'], featured: false, order: 3,
    },

    // Drinks
    {
      _id: 'dish-spritz', name: 'Verdure Seasonal Spritz', imgKey: 'spritz',
      catId: 'cat-drinks', price: 320,
      description: 'House-infused seasonal botanical, prosecco, soda, fresh herbs, citrus',
      tags: ['seasonal', 'new'], featured: true, order: 1,
    },
    {
      _id: 'dish-cold-brew', name: 'Cold Brew Martini', imgKey: 'coldBrew',
      catId: 'cat-drinks', price: 350,
      description: '24-hour cold brew espresso, vodka, coffee liqueur, vanilla syrup',
      tags: ['signature'], featured: false, order: 2,
    },
  ]

  for (const item of items) {
    const imgUrl = (IMAGES.menu as Record<string, string>)[item.imgKey]
    const image  = await uploadImage(imgUrl, `${slug(item.name)}.jpg`)

    await client.createOrReplace({
      _id:   item._id,
      _type: 'menuItem',
      name:  item.name,
      slug:  { _type: 'slug', current: slug(item.name) },
      description: item.description,
      price:  item.price,
      category: { _type: 'reference', _ref: item.catId },
      image:  image ? { ...image, alt: item.name } : undefined,
      tags:   item.tags,
      available: true,
      featured:  item.featured,
      order:     item.order,
    })
    console.log(`  \u2713 ${item.name} \u2014 BDT ${item.price}`)
  }
}

async function seedTeamMembers() {
  console.log('\n👤 Seeding team members...')

  const team = [
    {
      _id: 'team-leila', imgKey: 'teamLeila', order: 1,
      name: 'Leila Hossain', role: 'Head Chef & Co-founder',
      bio:     'Leila trained in Lyon and Istanbul before returning to Dhaka to open Verdure. She believes food should be honest, seasonal, and full of memory.',
      funFact: 'Makes her own miso from scratch every October.',
    },
    {
      _id: 'team-rashid', imgKey: 'teamRashid', order: 2,
      name: 'Rashid Karim', role: 'Sous Chef',
      bio:     'Rashid runs the morning kitchen and is obsessed with fermentation. Everything from our house pickles to the sourdough starter is his.',
      funFact: 'Has 12 different sourdough starters at home.',
    },
    {
      _id: 'team-mia', imgKey: 'teamMia', order: 3,
      name: 'Mia Chen',    role: 'Pastry Chef',
      bio:     'Mia trained in Paris and brings a French precision to Bangladeshi seasonal fruits. Her tarts sell out every weekend before noon.',
      funFact: 'Wakes up at 4am every morning \u2014 voluntarily.',
    },
    {
      _id: 'team-tariq', imgKey: 'teamTariq', order: 4,
      name: 'Tariq Islam',  role: 'Floor Manager',
      bio:     'Tariq makes sure every guest feels like a regular from their very first visit. He knows your order before you do.',
      funFact: 'Remembers the favourite dish of every repeat guest.',
    },
  ]

  for (const member of team) {
    const imgUrl = IMAGES[member.imgKey as keyof typeof IMAGES] as string
    const image  = await uploadImage(imgUrl, `${slug(member.name)}.jpg`)

    await client.createOrReplace({
      _id:   member._id,
      _type: 'teamMember',
      name:  member.name,
      role:  member.role,
      bio:   member.bio,
      funFact: member.funFact,
      image: image ? { ...image, alt: `${member.name} \u2014 ${member.role}` } : undefined,
      order: member.order,
    })
    console.log(`  \u2713 ${member.name} \u2014 ${member.role}`)
  }
}

async function seedGalleryImages() {
  console.log('\n🖼️  Seeding gallery images...')

  const gallery = [
    { _id: 'gal-space1',  cat: 'space',  ori: 'landscape', featured: true,  title: 'Verdure main dining room',    imgKey: 'space1'  },
    { _id: 'gal-food1',   cat: 'food',   ori: 'landscape', featured: true,  title: 'Seasonal tasting plate',      imgKey: 'food1'   },
    { _id: 'gal-food2',   cat: 'food',   ori: 'portrait',  featured: true,  title: 'Wild mushroom risotto',       imgKey: 'food2'   },
    { _id: 'gal-space2',  cat: 'space',  ori: 'portrait',  featured: false, title: 'Bistro interior details',     imgKey: 'space2'  },
    { _id: 'gal-food3',   cat: 'food',   ori: 'normal',    featured: true,  title: 'Burrata garden salad',        imgKey: 'food3'   },
    { _id: 'gal-people1', cat: 'people', ori: 'portrait',  featured: false, title: 'Chef at work',                imgKey: 'people1' },
    { _id: 'gal-food4',   cat: 'food',   ori: 'landscape', featured: true,  title: 'Miso glazed cod plating',     imgKey: 'food4'   },
    { _id: 'gal-space3',  cat: 'space',  ori: 'landscape', featured: false, title: 'Bar and beverages',           imgKey: 'space3'  },
    { _id: 'gal-food5',   cat: 'food',   ori: 'portrait',  featured: false, title: 'Seasonal fruit tart',         imgKey: 'food5'   },
    { _id: 'gal-people2', cat: 'people', ori: 'landscape', featured: false, title: 'Kitchen team in action',      imgKey: 'people2' },
    { _id: 'gal-food6',   cat: 'food',   ori: 'normal',    featured: false, title: 'Cold brew martini close-up',  imgKey: 'food6'   },
    { _id: 'gal-space4',  cat: 'space',  ori: 'normal',    featured: false, title: 'Verdure table setting',       imgKey: 'space4'  },
  ]

  for (let i = 0; i < gallery.length; i++) {
    const g      = gallery[i]
    const imgUrl = (IMAGES.gallery as Record<string, string>)[g.imgKey]
    const image  = await uploadImage(imgUrl, `gallery-${g.imgKey}.jpg`)

    await client.createOrReplace({
      _id:   g._id,
      _type: 'galleryImage',
      title:       g.title,
      category:    g.cat,
      orientation: g.ori,
      featured:    g.featured,
      order:       i + 1,
      image: image ? { ...image, alt: g.title } : undefined,
    })
    console.log(`  \u2713 ${g.title}`)
  }
}

async function seedTestimonials() {
  console.log('\n⭐ Seeding testimonials...')

  const reviews = [
    {
      _id: 'rev-1', name: 'Nadia Rahman', rating: 5, source: 'google', featured: true,
      date:   'February 2025',
      review: 'Absolutely stunning food and atmosphere. The mushroom risotto was the best I have had outside of Italy. The team is warm and the pacing was perfect. We will be back.',
    },
    {
      _id: 'rev-2', name: 'Arin Chowdhury', rating: 5, source: 'tripadvisor', featured: true,
      date:   'January 2025',
      review: 'Verdure is in a completely different league. The shakshuka for breakfast alone is worth the visit. Seasonal, honest, delicious. Exactly what Dhaka needed.',
    },
    {
      _id: 'rev-3', name: 'Fahmida & Tariq', rating: 5, source: 'google', featured: true,
      date:   'March 2025',
      review: 'We celebrated our anniversary here and could not have chosen better. The chef came out to say hello. The miso cod was extraordinary. A truly special evening.',
    },
    {
      _id: 'rev-4', name: 'Omar Siddiqui', rating: 4, source: 'instagram', featured: true,
      date:   'March 2025',
      review: 'The food is creative without being pretentious. Loved that the menu changes with the season \u2014 every visit feels new. Service is genuinely warm.',
    },
    {
      _id: 'rev-5', name: 'Priya Mehta', rating: 5, source: 'direct', featured: true,
      date:   'February 2025',
      review: 'I have been to many restaurants in Dhaka but Verdure has a soul that most do not. You can taste the care in every dish. The sourdough toast alone is worth it.',
    },
    {
      _id: 'rev-6', name: 'Kamrul Hasan', rating: 5, source: 'google', featured: false,
      date:   'January 2025',
      review: 'Came in on a Friday evening without a reservation \u2014 they found us a table in 10 minutes and treated us like regulars. Food was outstanding. Grass-fed burger is incredible.',
    },
  ]

  for (const r of reviews) {
    await client.createOrReplace({
      _id:      r._id,
      _type:    'testimonial',
      name:     r.name,
      review:   r.review,
      rating:   r.rating,
      source:   r.source,
      date:     r.date,
      featured: r.featured,
    })
    console.log(`  \u2713 ${r.name} \u2014 ${'⭐'.repeat(r.rating)}`)
  }
}

async function seedHomePage() {
  console.log('\n🏠 Seeding homePage...')

  const heroImg  = await uploadImage(IMAGES.hero,  'hero.jpg')
  const aboutImg = await uploadImage(IMAGES.about, 'about.jpg')
  const ctaImg   = await uploadImage(IMAGES.ctaBg, 'cta-bg.jpg')

  await client.createOrReplace({
    _id:   'homePage',
    _type: 'homePage',

    hero: {
      headingLine1:      'Fresh from the garden,',
      headingLine2:      'cooked with care,',
      headingAccentLine: 'to your plate.',
      subtext:           'Seasonal. Honest. Delicious. We cook with what is fresh today.',
      backgroundImage:   heroImg ? { ...heroImg, alt: 'Verdure Bistro dining room' } : undefined,
      primaryBtnText:    'Explore Menu',
      primaryBtnLink:    '/menu',
      secondaryBtnText:  'Book a Table',
      secondaryBtnLink:  '/reservation',
    },

    marqueeItems: [
      'Seasonal Menu',
      'Fresh Daily',
      'Local Sourcing',
      'Wed\u2013Sun Open',
      'Walk-ins Welcome',
      'Honest Cooking',
      'Small Kitchen',
      'Big Passion',
    ],

    aboutSnippet: {
      label:      'Our Story',
      heading:    'Born in Banani with 8 tables and a big dream.',
      paragraph1: 'Verdure started in 2021 with a simple idea \u2014 cook what is fresh, cook it well, and make people feel at home. We opened with 8 tables and a handwritten menu on a chalkboard.',
      paragraph2: 'Three years later we are still sourcing from the same farms, still changing the menu weekly, and still obsessing over every plate that leaves our kitchen.',
      btnText:    'Read Our Story',
      image:      aboutImg ? { ...aboutImg, alt: 'Verdure Bistro interior' } : undefined,
    },

    featuredMenuSection: {
      label:   'What We Serve',
      heading: 'This Week\'s Favourites',
      subtext: 'Our menu changes with the season. These are the dishes everyone is ordering right now.',
      featuredItems: [
        { _type: 'reference', _ref: 'dish-shakshuka',   _key: 'fi1' },
        { _type: 'reference', _ref: 'dish-burrata',     _key: 'fi2' },
        { _type: 'reference', _ref: 'dish-cod',         _key: 'fi3' },
        { _type: 'reference', _ref: 'dish-risotto',     _key: 'fi4' },
        { _type: 'reference', _ref: 'dish-brulee',      _key: 'fi5' },
        { _type: 'reference', _ref: 'dish-eggs-royale', _key: 'fi6' },
      ],
    },

    galleryPreviewSection: {
      label:   'From Our Kitchen',
      heading: 'A peek inside Verdure.',
      featuredImages: [
        { _type: 'reference', _ref: 'gal-space1',  _key: 'gi1' },
        { _type: 'reference', _ref: 'gal-food1',   _key: 'gi2' },
        { _type: 'reference', _ref: 'gal-food2',   _key: 'gi3' },
        { _type: 'reference', _ref: 'gal-food3',   _key: 'gi4' },
        { _type: 'reference', _ref: 'gal-food4',   _key: 'gi5' },
        { _type: 'reference', _ref: 'gal-space3',  _key: 'gi6' },
      ],
    },

    reservationCta: {
      heading:       'Ready for a good meal?',
      subtext:       'Reserve your table online or just walk in. We love a spontaneous visit.',
      tableAvailText:'3\u20134',
      backgroundImage: ctaImg ? { ...ctaImg, alt: 'Verdure Bistro table setting' } : undefined,
    },

    testimonialsSection: {
      label:   'Guest Reviews',
      heading: 'What people are saying.',
      featuredTestimonials: [
        { _type: 'reference', _ref: 'rev-1', _key: 't1' },
        { _type: 'reference', _ref: 'rev-2', _key: 't2' },
        { _type: 'reference', _ref: 'rev-3', _key: 't3' },
        { _type: 'reference', _ref: 'rev-4', _key: 't4' },
        { _type: 'reference', _ref: 'rev-5', _key: 't5' },
      ],
    },

    seo: {
      metaTitle:       'Verdure Bistro \u2014 Seasonal Dining in Dhaka',
      metaDescription: 'A contemporary bistro in Banani, Dhaka. Seasonal menu, locally sourced, honestly cooked. Open Wednesday to Sunday.',
    },
  })

  console.log('\u2705 homePage seeded')
}

async function seedAboutPage() {
  console.log('\n📖 Seeding aboutPage...')

  const heroImg  = await uploadImage(IMAGES.about, 'about-hero.jpg')
  const aboutImg = await uploadImage(IMAGES.about, 'about-story.jpg')
  const ctaImg   = await uploadImage(IMAGES.ctaBg, 'about-cta.jpg')

  await client.createOrReplace({
    _id:   'aboutPage',
    _type: 'aboutPage',

    hero: {
      headingLine1:      'Our story,',
      headingLine2:      'our passion,',
      headingAccentLine: 'our people.',
      subtext:           'Born in Banani with 8 tables and a dream. Still cooking with the same love, every day.',
      backgroundImage:   heroImg ? { ...heroImg, alt: 'Verdure Bistro kitchen' } : undefined,
    },

    storySection: {
      label:   'Our Story',
      heading: 'A bistro built on honesty.',
      paragraph1: 'Verdure opened in March 2021 in a small corner of Banani with 8 tables, a chalkboard menu, and a team of four. The idea was simple: cook what is in season, cook it with care, and treat every guest like family.',
      paragraph2: 'In our first week, we changed the menu three times because the market had different vegetables than expected. That flexibility \u2014 that commitment to freshness over formula \u2014 is still at the heart of everything we do.',
      paragraph3: 'Today we are still small by design. We believe a smaller kitchen means more attention to every plate. Our menu changes weekly based on what our suppliers bring us, and we would not have it any other way.',
      highlightQuote: 'We would rather close early than serve something that is not at its best.',
      images: [
        aboutImg ? { ...aboutImg, alt: 'Verdure kitchen', _type: 'image', _key: 'si1' } : null,
        aboutImg ? { ...aboutImg, alt: 'Fresh ingredients', _type: 'image', _key: 'si2' } : null,
        aboutImg ? { ...aboutImg, alt: 'Our dining room', _type: 'image', _key: 'si3' } : null,
        aboutImg ? { ...aboutImg, alt: 'The team at work', _type: 'image', _key: 'si4' } : null,
      ].filter(Boolean) as any,
    },

    philosophySection: {
      label:   'How We Think',
      heading: 'Three things we never compromise on.',
      values: [
        { _key: 'v1', number: '01', title: 'Freshness First',    description: 'If it is not fresh today, it is not on the menu today. Simple as that.'               },
        { _key: 'v2', number: '02', title: 'Local Always',       description: 'We source from Dhaka\'s best suppliers and farms within 200km wherever possible.'      },
        { _key: 'v3', number: '03', title: 'Waste Nothing',      description: 'Every trim, every skin, every stem finds a purpose. Our stock, pickles, and oils are proof.' },
      ],
    },

    timeline: {
      label:   'Our Journey',
      heading: 'Three years in the making.',
      items: [
        { _key: 'tl1', year: '2021', title: 'The Beginning',      description: 'Verdure opens in Banani with 8 tables, 4 team members, and a handwritten menu.'     },
        { _key: 'tl2', year: '2022', title: 'Finding Our Rhythm', description: 'First full seasonal menu cycle completed. Weekly menu changes become a signature.'    },
        { _key: 'tl3', year: '2023', title: 'Growing the Team',   description: 'Mia joins as pastry chef. Dessert menu launched. Weekend brunch introduced.'         },
        { _key: 'tl4', year: '2024', title: 'Community',          description: 'Hosted first community table dinners. Partnered with 6 local farms directly.'        },
        { _key: 'tl5', year: '2025', title: 'Still Growing',      description: 'New tasting menu launching this spring. Still 8 tables. Some things should not change.' },
      ],
    },

    featuredChef: { _type: 'reference', _ref: 'team-leila' },

    cta: {
      heading:     'Come eat with us.',
      subtext:     'Wednesday to Sunday. Walk-ins welcome. We will find you a table.',
      buttonText:  'Reserve a Table',
      buttonLink:  '/reservation',
      backgroundImage: ctaImg ? { ...ctaImg, alt: '' } : undefined,
    },

    seo: {
      metaTitle:       'About Verdure Bistro \u2014 Our Story & Team',
      metaDescription: 'Learn about Verdure Bistro \u2014 born in Banani in 2021 with 8 tables and a simple dream: cook what is fresh, cook it well.',
    },
  })

  console.log('\u2705 aboutPage seeded')
}

async function seedMenuPage() {
  console.log('\n🍽️  Seeding menuPage...')

  const heroImg = await uploadImage(IMAGES.hero, 'menu-hero.jpg')

  await client.createOrReplace({
    _id:   'menuPage',
    _type: 'menuPage',

    hero: {
      headingLine1:      'What\'s good',
      headingAccentLine: 'today.',
      subtext:           'Our menu changes with what is fresh. Everything here was sourced this week.',
      backgroundImage:   { ...heroImg, alt: 'Verdure menu spread' },
    },

    seasonalBadge: 'Spring 2025 Menu',

    chefSpecial: { _type: 'reference', _ref: 'dish-cod' },

    dietaryGuide: {
      heading: 'Something for everyone.',
      subtext: 'We cater to most dietary needs \u2014 just ask your server. Most dishes can be adapted.',
    },

    seasonNote: {
      heading: 'Menu changes every week.',
      text:    'We update our menu based on what is fresh and in season. Follow us on Instagram @verdurebistro for the latest additions, or call ahead to check availability.',
      btnText: 'Follow on Instagram',
      btnLink: 'https://instagram.com/verdurebistro',
    },

    seo: {
      metaTitle:       'Menu \u2014 Verdure Bistro Dhaka',
      metaDescription: 'Seasonal dishes crafted fresh daily. Menu changes weekly based on what is fresh.',
    },
  })

  console.log('\u2705 menuPage seeded')
}

async function seedReservationPage() {
  console.log('\n📅 Seeding reservationPage...')

  const heroImg    = await uploadImage(IMAGES.ctaBg, 'reservation-hero.jpg')
  const privateImg = await uploadImage(IMAGES.ctaBg, 'private-dining.jpg')

  await client.createOrReplace({
    _id:   'reservationPage',
    _type: 'reservationPage',

    hero: {
      headingLine1:      'Save us',
      headingAccentLine: 'a seat.',
      subtext:           'Reserve your table online. Or just walk in \u2014 we always keep a few tables for spontaneous visits.',
      backgroundImage:   { ...heroImg, alt: 'Verdure table setting' },
    },

    privateDining: {
      heading:     'Planning something special?',
      description: 'We offer private dining for groups of up to 30 guests. Birthdays, anniversaries, corporate dinners \u2014 we will design a menu around your occasion.',
      features: [
        'Custom seasonal menu designed for your event',
        'Full venue buyout available on Mondays & Tuesdays',
        'Dedicated server for your group',
        'Welcome drink and canap\u00E9s on arrival',
        'Floral arrangement and table styling available',
      ],
      btnText: 'Enquire About Private Dining',
      btnLink: 'mailto:events@verdurebistro.com',
      image:   { ...privateImg, alt: 'Private dining at Verdure' },
    },

    faq: [
      { _key: 'fq1', question: 'Can I walk in without a reservation?',   answer: 'Yes! We keep a few tables available every evening for walk-ins. Weekends fill up fast so we recommend booking ahead for Friday and Saturday.' },
      { _key: 'fq2', question: 'What is your cancellation policy?',      answer: 'We ask for at least 2 hours notice for cancellations. For groups of 6 or more, 24 hours notice is appreciated.' },
      { _key: 'fq3', question: 'Do you accommodate dietary requirements?',answer: 'Absolutely. Most dishes can be adapted for vegetarian, vegan, or gluten-free diets. Please mention any allergies when booking.' },
      { _key: 'fq4', question: 'Is there a dress code?',                 answer: 'Smart casual. We want you to feel comfortable \u2014 please dress however makes you feel good.' },
      { _key: 'fq5', question: 'Do you take large group bookings?',      answer: 'For groups of 10 or more, please call us directly on +880 1800-456789 so we can make proper arrangements.' },
    ],

    seo: {
      metaTitle:       'Reserve a Table \u2014 Verdure Bistro Dhaka',
      metaDescription: 'Book your table at Verdure Bistro. Open Wednesday to Sunday. Walk-ins welcome.',
    },
  })

  console.log('\u2705 reservationPage seeded')
}

async function seedContactPage() {
  console.log('\n📞 Seeding contactPage...')

  const heroImg = await uploadImage(IMAGES.about, 'contact-hero.jpg')

  await client.createOrReplace({
    _id:   'contactPage',
    _type: 'contactPage',

    hero: {
      headingLine1:      'Say',
      headingAccentLine: 'hello.',
      subtext:           'We love hearing from you. Whether it is a question, a compliment, or a complaint.',
      backgroundImage:   { ...heroImg, alt: 'Verdure Bistro entrance' },
    },

    formSection: {
      heading: 'Send us a message.',
      subtext: 'We read every message and reply within 24 hours.',
    },

    departments: [
      { _key: 'd1', icon: 'UtensilsCrossed', title: 'General Enquiries',  description: 'Questions about our menu or opening times', contactValue: 'hello@verdurebistro.com',  type: 'email' },
      { _key: 'd2', icon: 'CalendarDays',    title: 'Reservations',       description: 'Book a table or check availability',         contactValue: 'book@verdurebistro.com',   type: 'email' },
      { _key: 'd3', icon: 'PartyPopper',     title: 'Private Events',     description: 'Buyouts, birthdays & corporate dinners',     contactValue: 'events@verdurebistro.com', type: 'email' },
      { _key: 'd4', icon: 'Phone',           title: 'Call Us',            description: 'Speak to someone directly',                  contactValue: '+880 1800-456789',          type: 'phone' },
    ],

    faq: [
      { _key: 'cfq1', question: 'Where are you located?',          answer: '47 Banani Road 11, Dhaka 1213. We are on the ground floor of the corner building. Street parking available in front.' },
      { _key: 'cfq2', question: 'What are your opening hours?',    answer: 'We are open Wednesday to Sunday. Lunch from 12:00, dinner until 23:00 on Fridays and Saturdays.' },
      { _key: 'cfq3', question: 'Do you offer delivery or takeaway?', answer: 'We currently do not offer delivery. We believe some food is best eaten in the restaurant. Takeaway is available for select items \u2014 please call ahead.' },
    ],

    seo: {
      metaTitle:       'Contact \u2014 Verdure Bistro Dhaka',
      metaDescription: 'Get in touch with Verdure Bistro. We\'d love to hear from you.',
    },
  })

  console.log('\u2705 contactPage seeded')
}

async function seedGalleryPage() {
  console.log('\n🖼️  Seeding galleryPage...')

  const heroImg = await uploadImage(IMAGES.hero, 'gallery-hero.jpg')

  await client.createOrReplace({
    _id:   'galleryPage',
    _type: 'galleryPage',

    hero: {
      headingLine1:      'Food should look',
      headingLine2:      'as good as',
      headingAccentLine: 'it tastes.',
      subtext:           'A peek into our kitchen, our space, and our people.',
      backgroundImage:   { ...heroImg, alt: 'Verdure gallery' },
    },

    instagramSection: {
      heading:         'Follow along @verdurebistro',
      instagramHandle: '@verdurebistro',
      ctaText:         'See more on Instagram',
      hashtag:         '#VerdureBistroDhaka',
    },

    seo: {
      metaTitle:       'Gallery \u2014 Verdure Bistro Dhaka',
      metaDescription: 'A visual journey through our kitchen, food, space, and people.',
    },
  })

  console.log('\u2705 galleryPage seeded')
}

async function seedTeamPage() {
  console.log('\n👥 Seeding teamPage...')

  const heroImg = await uploadImage(IMAGES.chef, 'team-hero.jpg')

  await client.createOrReplace({
    _id:   'teamPage',
    _type: 'teamPage',

    hero: {
      headingLine1:      'The people who',
      headingLine2:      'cook',
      headingAccentLine: 'your food.',
      subtext:           'Small team. Big passion. Every plate is personal.',
      backgroundImage:   heroImg ? { ...heroImg, alt: 'Verdure kitchen team' } : undefined,
    },

    cultureSection: {
      label:   'How We Work',
      heading: 'Kitchen culture at Verdure.',
      subtext: 'We believe a happy kitchen makes better food. Here is how we do it.',
      features: [
        { _key: 'cf1', number: '01', title: 'No Hierarchy in Taste',   description: 'Every team member tastes every dish before it goes out. Everyone\'s palate matters.'       },
        { _key: 'cf2', number: '02', title: 'Learn Every Week',        description: 'We cook something new every week \u2014 even if it does not make the menu, the learning does.'   },
        { _key: 'cf3', number: '03', title: 'Rest is Not Optional',    description: 'No 80-hour weeks here. We believe rested cooks make better food. Everyone gets two days off.' },
      ],
    },

    joinCta: {
      heading:     'Want to cook with us?',
      description: 'We are always looking for curious, passionate people who love good food. Send us your CV and a note about your favourite dish.',
      btnText:     'Get in Touch',
      btnLink:     'mailto:jobs@verdurebistro.com',
    },

    seo: {
      metaTitle:       'Our Team \u2014 Verdure Bistro Dhaka',
      metaDescription: 'Meet the small but passionate team behind every plate at Verdure Bistro.',
    },
  })

  console.log('\u2705 teamPage seeded')
}

async function clearData() {
  console.log('\n🧹 Clearing existing data...')
  const types = [
    'restaurantInfo', 'menuCategory', 'menuItem', 'galleryImage', 
    'teamMember', 'testimonial', 'homePage', 'aboutPage', 
    'menuPage', 'reservationPage', 'contactPage', 'galleryPage', 'teamPage'
  ]
  const query = `*[_type in [${types.map(t => `"${t}"`).join(',')}]]`
  try {
    await client.delete({ query })
    console.log('✅ Data cleared')
  } catch (err) {
    console.warn('⚠ Could not clear data:', err)
  }
}

async function main() {
  const isReset = process.argv.includes('--reset')

  console.log('\n🌿 Verdure Bistro — Sanity Seed Script')
  console.log('━'.repeat(50))
  console.log(`📡 Project: ${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}`)
  console.log(`📦 Dataset: ${process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'}`)
  if (isReset) console.log('🔥 Mode: RESET (Clearing data first)')
  console.log('━'.repeat(50))

  try {
    if (isReset) {
      await clearData()
    }

    await seedRestaurantInfo()
    await seedMenuCategories()
    await seedMenuItems()
    await seedTeamMembers()
    await seedGalleryImages()
    await seedTestimonials()
    await seedHomePage()
    await seedAboutPage()
    await seedMenuPage()
    await seedReservationPage()
    await seedContactPage()
    await seedGalleryPage()
    await seedTeamPage()

    console.log('\n' + '━'.repeat(50))
    console.log('🎉 All data seeded successfully!')
    console.log('━'.repeat(50))
    console.log('\nNext steps:')
    console.log('  1. Open Sanity Studio at /studio')
    console.log('  2. Verify all documents are created')
    console.log('  3. Replace placeholder images with real photos')
    console.log('  4. Publish all documents (they are in draft state)')
    console.log('')

  } catch (err) {
    console.error('\n❌ Seed failed:', err)
    process.exit(1)
  }
}

main()
