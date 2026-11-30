export const BRAND = {
  name: 'Mabelyn Laphing House',
  tagline: 'Best Laphing & Keema Noodles in Town',
  shortLocation: 'Mahalaxmi Na.Pa., Devisthan, Lalitpur',
  fullAddress: 'Mahalaxmi Na.Pa., Devisthan (Near Mahalaxmi Campus), Lubhu, Lalitpur, Nepal',
  hours: 'Open Daily • 9:00 AM – 8:00 PM',
  primaryPhone: '9860111870',
  primaryPhoneHref: 'tel:+9779860111870',
  secondaryPhone: '9849875915',
  secondaryPhoneHref: 'tel:+9779849875915',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Mabelyn+laphing+house+Mahalaxmi+campus+Lalitpur+Nepal',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=27.6408739,85.3796412+(Mabelyn+Laphing+House)&t=&z=16&ie=UTF8&iwloc=B&output=embed',
  routeNote:
    "Coming down from Lakuri Bhanjyang or Treebones Resort? We're just 5 mins (2.6 km) ahead along NH15!",
} as const

export interface TourStop {
  step: string
  image: string
  alt: string
  label: string
  headline: string
  subtitle?: string
  copy?: string
  isHero?: boolean
  objectPosition?: string
}

export const TOUR_STOPS: TourStop[] = [
  {
    step: '01',
    image: '/images/01-gate.jpg',
    alt: 'Main terracotta gate and welcoming signboard of Mabelyn Laphing House framed by bougainvillea',
    label: 'The Gate',
    headline: 'Welcome to Mabelyn Laphing House',
    subtitle: 'Mahalaxmi Na.Pa., Devisthan, Lalitpur • Open Daily 9:00 AM – 8:00 PM',
    isHero: true,
    objectPosition: 'center center',
  },
  {
    step: '02',
    image: '/images/02-courtyard-entry.jpg',
    alt: 'Open-air courtyard entrance strung with colorful Tibetan prayer flags and warm lanterns',
    label: 'Courtyard Entry',
    headline: 'Step Under the Prayer Flags',
    copy: "Leave the road behind and walk into Lubhu's favorite open-air hangout.",
    objectPosition: 'center center',
  },
  {
    step: '03',
    image: '/images/03-walkway.jpg',
    alt: 'Sunlit stone walkway lined with lace-draped private wooden booths and prayer flags',
    label: 'Private Booths',
    headline: 'Cozy Private Booths',
    copy: 'Lace-draped wooden alcoves made for catching up with friends and family.',
    objectPosition: 'center center',
  },
  {
    step: '04',
    image: '/images/04-courtyard.jpg',
    alt: 'Spacious rustic courtyard with wooden cabins and warm evening string lights',
    label: 'The Courtyard',
    headline: 'Gather in the Courtyard',
    copy: 'Spacious rustic cabins, warm evening lights, and good energy all day long.',
    objectPosition: 'center center',
  },
  {
    step: '05',
    image: '/images/05-art-wall.jpg',
    alt: 'Illustrated food mural corner surrounded by potted plants and terracotta walls',
    label: 'Mural Corner',
    headline: 'Good Food, Good Mood',
    copy: 'Snap a photo by our mural corner while your order hits the counter.',
    objectPosition: 'center center',
  },
  {
    step: '06',
    image: '/images/06-kitchen.jpg',
    alt: 'Smiling chef preparing fresh golden laphing rolls inside the sunlit Mabelyn kitchen',
    label: 'The Kitchen',
    headline: 'Freshly Rolled to Order',
    copy: 'Handcrafted golden laphing, steaming keema noodles, and piping hot momos—straight from our spotless kitchen.',
    objectPosition: 'center 35%',
  },
]

export type MenuTabId =
  | 'laphing'
  | 'noodles'
  | 'momo-combos'
  | 'chatpate-snacks'
  | 'tea-drinks-desserts'
  | 'hukka-bar'

export interface SignatureCard {
  id: string
  title: string
  subtitle: string
  startingPrice: string
  image: string
  alt: string
  targetTab: MenuTabId
  tag: string
}

export const SIGNATURE_CARDS: SignatureCard[] = [
  {
    id: 'sig-laphing',
    title: 'Signature Laphing',
    subtitle: 'Dry or Jhol • From Rs. 65',
    startingPrice: 'From Rs. 65',
    image: '/images/menu-laphing.jpg',
    alt: 'Handcrafted golden laphing rolls topped with toasted sesame and crunchy fillings',
    targetTab: 'laphing',
    tag: 'House Specialty',
  },
  {
    id: 'sig-keema',
    title: 'Keema Noodles',
    subtitle: 'Veg, Egg, Buff & Chicken • From Rs. 120',
    startingPrice: 'From Rs. 120',
    image: '/images/menu-keema-noodles.jpg',
    alt: 'Steaming bowl of thick keema noodles topped with spiced minced meat, herbs, and peanuts',
    targetTab: 'noodles',
    tag: 'Most Ordered',
  },
  {
    id: 'sig-momo',
    title: 'Fresh Momos',
    subtitle: 'Steamed, Fried, Kothey & Chilly • From Rs. 130',
    startingPrice: 'From Rs. 130',
    image: '/images/menu-momo.jpg',
    alt: 'Plate of freshly steamed Nepali momos served with house tomato sesame achar',
    targetTab: 'momo-combos',
    tag: 'Steaming Hot',
  },
  {
    id: 'sig-sadeko',
    title: 'Chatpate & Sadeko',
    subtitle: 'Chau Chau, Kurkure & Laphing Chatpate • From Rs. 70',
    startingPrice: 'From Rs. 70',
    image: '/images/menu-sadeko.jpg',
    alt: 'Tangy spiced chau chau sadeko tossed with roasted peanuts and fresh coriander',
    targetTab: 'chatpate-snacks',
    tag: 'Street Favorite',
  },
  {
    id: 'sig-corndogs',
    title: 'Crispy Corndogs & Fries',
    subtitle: 'Buff, Chicken, Cheese & Nuggets • From Rs. 130',
    startingPrice: 'From Rs. 130',
    image: '/images/menu-corndogs-fries.jpg',
    alt: 'Golden panko-crusted crispy corndogs drizzled with sauces alongside seasoned French fries',
    targetTab: 'chatpate-snacks',
    tag: 'Crunchy Bites',
  },
  {
    id: 'sig-yomari',
    title: 'Yomari & Hot Tea',
    subtitle: 'Chaku & Khuwa Yomari with Masala Chiya • From Rs. 20',
    startingPrice: 'From Rs. 20',
    image: '/images/menu-yomari-tea.jpg',
    alt: 'Traditional steamed Newari chaku yomari on a brass plate paired with steaming masala milk tea',
    targetTab: 'tea-drinks-desserts',
    tag: 'Local Classic',
  },
]

export interface ComboOffer {
  id: string
  title: string
  priceLabel: string
  badge: string
  details: string
}

export const VALUE_COMBOS: ComboOffer[] = [
  {
    id: 'combo-momo-laphing',
    title: 'Momo + Mix Laphing + Coke',
    priceLabel: 'Rs. 300 (Buff) / Rs. 330 (Chicken)',
    badge: 'Student Favorite',
    details: 'A full plate of momos paired with Mix Laphing and a chilled Coke.',
  },
  {
    id: 'combo-keema-laphing',
    title: 'Keema Noodles + Mix Laphing + Coke',
    priceLabel: 'Rs. 330 (Buff) / Rs. 350 (Chicken)',
    badge: 'Best Seller',
    details: 'Our two signature bowls together with a chilled Coke for ultimate comfort.',
  },
  {
    id: 'combo-gorkha-sadeko',
    title: 'Gorkha Beer + Peanut Sadeko + Mix Salad',
    priceLabel: 'Rs. 600',
    badge: 'Courtyard Chill • 18+',
    details: 'Chilled Gorkha Beer with spicy roasted peanut sadeko and crisp mix salad.',
  },
]

export interface SinglePriceItem {
  name: string
  note?: string
  price: string
  featured?: boolean
}

export interface MultiColumnItem {
  name: string
  note?: string
  values: string[]
  featured?: boolean
}

export type MenuGroup =
  | {
      id: string
      title: string
      subtitle?: string
      layout: 'table'
      columns: string[]
      items: MultiColumnItem[]
    }
  | {
      id: string
      title: string
      subtitle?: string
      layout: 'list'
      items: SinglePriceItem[]
    }

export interface MenuCategory {
  id: MenuTabId
  label: string
  shortLabel: string
  description: string
  badge?: string
  groups: MenuGroup[]
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'laphing',
    label: 'Laphing',
    shortLabel: 'Laphing',
    description:
      'Freshly steamed yellow mung-bean sheets rolled to order with house chili oil, garlic-ginger soy, and crunchy toppings.',
    groups: [
      {
        id: 'laphing-classic',
        title: 'Handcrafted Laphing',
        subtitle: 'Choose classic Dry or tangy chilled Jhol',
        layout: 'table',
        columns: ['Dry', 'Jhol'],
        items: [
          { name: 'Plain', values: ['Rs. 65', 'Rs. 70'] },
          { name: 'Chau Chau', values: ['Rs. 75', 'Rs. 80'] },
          { name: 'Chips', values: ['Rs. 80', 'Rs. 85'] },
          { name: 'Peanut', values: ['Rs. 85', 'Rs. 90'] },
          { name: 'Chau Chau + Chips', values: ['Rs. 90', 'Rs. 95'] },
          { name: 'Chips + Peanut', values: ['Rs. 90', 'Rs. 95'] },
          { name: 'Chau Chau + Peanut', values: ['Rs. 90', 'Rs. 95'] },
          {
            name: 'Mix',
            note: 'Peanut, Chau Chau & Chips',
            values: ['Rs. 100', 'Rs. 105'],
            featured: true,
          },
        ],
      },
    ],
  },
  {
    id: 'noodles',
    label: 'Noodles',
    shortLabel: 'Noodles',
    description:
      'Savory hand-tossed Keema Noodles, fiery Current Noodles, and comforting Nepali-style Chau Chau Pakako.',
    groups: [
      {
        id: 'keema-noodles',
        title: 'Keema Noodles',
        subtitle: 'Available in Half and Full bowls',
        layout: 'table',
        columns: ['Half', 'Full'],
        items: [
          { name: 'Veg Keema Noodles', values: ['Rs. 120', 'Rs. 150'] },
          { name: 'Buff Keema Noodles', values: ['Rs. 140', 'Rs. 180'], featured: true },
          { name: 'Egg Keema Noodles', values: ['Rs. 140', 'Rs. 180'] },
          { name: 'Chicken Keema Noodles', values: ['Rs. 160', 'Rs. 200'], featured: true },
          {
            name: 'Buff Mix Keema',
            note: 'Egg + Buff Keema',
            values: ['Rs. 200', 'Rs. 250'],
          },
          {
            name: 'Chicken Mix Keema',
            note: 'Egg + Chicken Keema',
            values: ['Rs. 250', 'Rs. 300'],
          },
        ],
      },
      {
        id: 'current-noodles',
        title: 'Current Noodles',
        subtitle: 'Hot, bold & spicy',
        layout: 'list',
        items: [
          { name: 'Current Noodles', price: 'Rs. 120' },
          { name: 'Egg Current', price: 'Rs. 140' },
          { name: 'Buff Sausage Current', price: 'Rs. 160' },
          { name: 'Chicken Sausage Current', price: 'Rs. 170' },
          { name: 'Mix Buff Current', note: 'Egg + Buff Sausage', price: 'Rs. 200' },
          { name: 'Mix Chicken Current', note: 'Egg + Chicken Sausage', price: 'Rs. 220' },
        ],
      },
      {
        id: 'chau-chau-pakako',
        title: 'Chau Chau Pakako',
        subtitle: 'Warm, soupy or stir-fried classics',
        layout: 'list',
        items: [
          { name: 'Plain Chau Chau', price: 'Rs. 80' },
          { name: 'Chau Chau Fry', price: 'Rs. 100' },
          { name: 'Egg + Chau Chau', price: 'Rs. 110' },
          { name: 'Buff Sausage Chau Chau', price: 'Rs. 140' },
          { name: 'Chicken Sausage Chau Chau', price: 'Rs. 150' },
          {
            name: 'Mix Chau Chau',
            note: 'Egg + Buff / Chicken Sausage',
            price: 'Rs. 180 / Rs. 190',
          },
        ],
      },
    ],
  },
  {
    id: 'momo-combos',
    label: 'Momo & Combos',
    shortLabel: 'Momo & Combos',
    description:
      'Juicy hand-pleated momos served with house roasted tomato achar, plus crowd-favorite combo sets.',
    groups: [
      {
        id: 'momo-table',
        title: 'Fresh Momos',
        subtitle: 'Steamed, crispy Fried, pan-seared Kothey, or wok-tossed Chilly',
        layout: 'table',
        columns: ['Steamed', 'Fried', 'Kothey', 'Chilly'],
        items: [
          {
            name: 'Veg Momo',
            values: ['Rs. 130', 'Rs. 180', 'Rs. 180', 'Rs. 250'],
          },
          {
            name: 'Buff Momo',
            values: ['Rs. 150', 'Rs. 200', 'Rs. 200', 'Rs. 280'],
            featured: true,
          },
          {
            name: 'Chicken Momo',
            values: ['Rs. 180', 'Rs. 230', 'Rs. 230', 'Rs. 330'],
            featured: true,
          },
        ],
      },
      {
        id: 'combo-offers',
        title: 'Combo Offers',
        subtitle: 'Value sets crafted for courtyard hangouts',
        layout: 'list',
        items: [
          {
            name: 'Momo + Mix Laphing + Coke',
            price: 'Rs. 300 (Buff) / Rs. 330 (Chicken)',
            featured: true,
          },
          {
            name: 'Keema Noodles + Mix Laphing + Coke',
            price: 'Rs. 330 (Buff) / Rs. 350 (Chicken)',
            featured: true,
          },
          {
            name: 'Gorkha Beer + Peanut Sadeko + Mix Salad',
            note: 'Served to guests 18+',
            price: 'Rs. 600',
          },
        ],
      },
    ],
  },
  {
    id: 'chatpate-snacks',
    label: 'Chatpate & Snacks',
    shortLabel: 'Chatpate & Snacks',
    description:
      'Zesty street-style chatpate, smoky sadeko, crunchy golden corndogs, and traditional steamed Newari yomari.',
    groups: [
      {
        id: 'chatpate',
        title: 'Chatpate',
        layout: 'list',
        items: [
          { name: 'Chau Chau Sadeko / Chatpate', price: 'Rs. 70' },
          { name: 'Kurkure Chatpate', price: 'Rs. 110' },
          { name: 'Laphing Chatpate', price: 'Rs. 120', featured: true },
        ],
      },
      {
        id: 'sadeko-sausages',
        title: 'Sadeko & Sausages',
        layout: 'list',
        items: [
          { name: 'Peanut Sadeko', price: 'Rs. 100' },
          { name: 'Sukuti Sadeko', price: 'Rs. 300', featured: true },
          { name: 'Buff Sausage (2 Pcs)', price: 'Rs. 80' },
          { name: 'Chicken Sausage (2 Pcs)', price: 'Rs. 100' },
        ],
      },
      {
        id: 'corndogs-fries',
        title: 'Corndogs, Fries & Nuggets',
        layout: 'list',
        items: [
          { name: 'Buff Corndog (1 Pc)', price: 'Rs. 130' },
          { name: 'Chicken Corndog (1 Pc)', price: 'Rs. 150' },
          { name: 'Cheese Corndog (1 Pc)', price: 'Rs. 150', featured: true },
          { name: 'French Fries', price: 'Rs. 180' },
          { name: 'Chicken Nuggets (5 Pcs)', price: 'Rs. 150' },
        ],
      },
      {
        id: 'yomari-other',
        title: 'Yomari & Other Items',
        layout: 'list',
        items: [
          { name: 'Chaku Yomari (1 Pc)', price: 'Rs. 60', featured: true },
          { name: 'Khuwa Yomari (1 Pc)', price: 'Rs. 70', featured: true },
          { name: 'Egg + Buff Keema Steam', price: 'Rs. 150' },
          { name: 'Egg + Buff Keema Fry', price: 'Rs. 170' },
          { name: 'Egg + Chicken Keema Steam', price: 'Rs. 180' },
          { name: 'Egg + Chicken Keema Fry', price: 'Rs. 200' },
          { name: 'Bhatmas', price: 'Rs. 20' },
          { name: 'Chiura', price: 'Rs. 30' },
        ],
      },
    ],
  },
  {
    id: 'tea-drinks-desserts',
    label: 'Tea, Drinks & Desserts',
    shortLabel: 'Tea & Drinks',
    description:
      'Steaming masala chiya, spiced ginger-marij brews, chilled soft drinks, and classic Bhaktapur-style Juju Dahi.',
    groups: [
      {
        id: 'tea-coffee',
        title: 'Tea & Coffee',
        layout: 'list',
        items: [
          { name: 'Black Tea', price: 'Rs. 20' },
          { name: 'Lemon Tea', price: 'Rs. 25' },
          { name: 'Hot Lemon', price: 'Rs. 25' },
          { name: 'Milk Tea', price: 'Rs. 30' },
          { name: 'Masala Black Tea', price: 'Rs. 30' },
          { name: 'Ginger & Marij Black Tea', price: 'Rs. 30' },
          { name: 'Masala Milk Tea', price: 'Rs. 40', featured: true },
          { name: 'Black Coffee', price: 'Rs. 40' },
          { name: 'Hot Lemon with Honey', price: 'Rs. 40' },
          { name: 'Milk Coffee', price: 'Rs. 80' },
        ],
      },
      {
        id: 'cold-energy',
        title: 'Cold & Energy Drinks',
        layout: 'list',
        items: [
          { name: 'Real Juice', price: 'Rs. 30' },
          { name: 'Cold Lemon', price: 'Rs. 50' },
          { name: 'Coke / Fanta / Dew / Sprite / Slice', price: 'Rs. 70' },
          { name: 'Sprite with Lemon', price: 'Rs. 90' },
          { name: 'Red Bull', price: 'Rs. 150' },
          { name: 'Extreme', price: 'Rs. 200' },
        ],
      },
      {
        id: 'ice-creams-desserts',
        title: 'Ice Creams & Desserts',
        layout: 'list',
        items: [
          { name: 'Juju Dahi (Yogurt)', price: 'Rs. 70', featured: true },
          { name: 'Pepe Ice Cream', price: 'Ask at Counter' },
          { name: 'Kulfi', price: 'Ask at Counter' },
        ],
      },
    ],
  },
  {
    id: 'hukka-bar',
    label: 'Hukka & Bar',
    shortLabel: 'Hukka & Bar',
    description:
      'Relaxed evening courtyard pours, chilled Nepali brews, and smooth hukka sessions.',
    badge: 'Served responsibly to guests 18+',
    groups: [
      {
        id: 'hukka',
        title: 'Hukka',
        layout: 'list',
        items: [
          { name: 'Hukka Small', price: 'Rs. 250' },
          { name: 'Hukka Medium', price: 'Rs. 350' },
          { name: 'Cloud Hukka', price: 'Rs. 600', featured: true },
        ],
      },
      {
        id: 'beer',
        title: 'Beer',
        layout: 'list',
        items: [
          { name: 'Gorkha Small', price: 'Rs. 220' },
          { name: 'Gorkha Large', price: 'Rs. 440' },
          { name: 'Nepal Ice', price: 'Rs. 440' },
          { name: 'Tuborg', price: 'Rs. 550' },
        ],
      },
      {
        id: 'hard-drinks',
        title: 'Hard Drinks',
        subtitle: 'Quarter, Half, or Full bottle',
        layout: 'table',
        columns: ['Quarter', 'Half', 'Full'],
        items: [
          { name: 'Mustang', values: ['Rs. 350', 'Rs. 700', 'Rs. 1,400'] },
          { name: 'Golden Oak', values: ['Rs. 375', 'Rs. 750', 'Rs. 1,500'] },
          { name: '8848', values: ['Rs. 750', 'Rs. 1,500', 'Rs. 3,000'] },
          { name: 'Ruslan', values: ['Rs. 750', 'Rs. 1,500', 'Rs. 3,000'] },
          { name: 'Khukuri Rum', values: ['Rs. 750', 'Rs. 1,500', 'Rs. 3,000'] },
          { name: 'Old Durbar', values: ['Rs. 1,050', 'Rs. 2,100', 'Rs. 4,200'] },
        ],
      },
    ],
  },
]
