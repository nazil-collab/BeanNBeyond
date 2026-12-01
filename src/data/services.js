// What the café offers — used on the Home page "What we serve" section.
export const offerings = [
  {
    id: 'coffee',
    icon: 'coffee',
    title: 'Coffee & hot brews',
    text: 'Slow evenings deserve a good cup. Classic espresso drinks and creamy cold coffees.',
  },
  {
    id: 'burgers',
    icon: 'sandwich',
    title: 'Burgers & sandwiches',
    text: 'Stacked, toasted and made to order — the reason most tables go quiet for a minute.',
  },
  {
    id: 'shakes',
    icon: 'soda',
    title: 'Shakes & cool sips',
    text: 'Thick shakes, mojitos and chilled coolers for warm Kerala nights.',
  },
  {
    id: 'snacks',
    icon: 'cookie',
    title: 'Snacks & late bites',
    text: 'Fries, wraps and quick bites to share while the conversation runs late.',
  },
]

// Set to false once the menu below matches the café's real menu.
export const menuIsSample = true

// Menu page. Add `price` to any item (e.g. price: 149) and it will be shown.
export const menu = [
  {
    id: 'coffee',
    label: 'Coffee',
    items: [
      { name: 'Espresso', desc: 'Short, bold and straight to the point.' },
      { name: 'Cappuccino', desc: 'Espresso, steamed milk and a soft cap of foam.' },
      { name: 'Café latte', desc: 'Smooth, milky and easy to love.' },
      { name: 'Cold coffee', desc: 'Chilled, creamy and blended thick.' },
      { name: 'Hazelnut cold brew', desc: 'Slow-steeped coffee with a nutty finish.' },
    ],
  },
  {
    id: 'burgers',
    label: 'Burgers',
    items: [
      { name: 'Classic chicken burger', desc: 'Crispy chicken, lettuce and house mayo.' },
      { name: 'Beyond beef burger', desc: 'Juicy patty, cheese, caramelised onion.' },
      { name: 'Spicy zinger', desc: 'For those who like a little fire.' },
      { name: 'Veggie crunch', desc: 'Golden veg patty with fresh greens.' },
    ],
  },
  {
    id: 'sandwiches',
    label: 'Sandwiches',
    items: [
      { name: 'Club sandwich', desc: 'Triple-decker, toasted and loaded.' },
      { name: 'Grilled chicken', desc: 'Pressed with cheese until golden.' },
      { name: 'Paneer tikka', desc: 'Smoky paneer with mint mayo.' },
      { name: 'Egg mayo', desc: 'Simple, soft and comforting.' },
    ],
  },
  {
    id: 'shakes',
    label: 'Shakes & coolers',
    items: [
      { name: 'Chocolate shake', desc: 'Rich, thick and unapologetic.' },
      { name: 'Oreo shake', desc: 'Cookies and cream in a tall glass.' },
      { name: 'Strawberry mojito', desc: 'Fresh, fizzy and bright red.' },
      { name: 'Watermelon cooler', desc: 'The coolest way to end a hot day.' },
      { name: 'Blue lagoon', desc: 'Citrusy, sparkling and very photogenic.' },
    ],
  },
  {
    id: 'snacks',
    label: 'Snacks',
    items: [
      { name: 'Peri peri fries', desc: 'Crispy fries with a spicy dusting.' },
      { name: 'Loaded fries', desc: 'Cheese sauce, chicken and jalapeños.' },
      { name: 'Chicken wrap', desc: 'Grilled chicken rolled with crunchy veg.' },
      { name: 'Chicken nuggets', desc: 'Golden bites with dip.' },
    ],
  },
]

// Real guest reviews only. Leave empty to show the "tag us" guest wall instead.
// Example: { quote: '…', name: 'Guest name', source: 'Google review' }
export const testimonials = []
