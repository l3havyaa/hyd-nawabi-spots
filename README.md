# Nawabi Spots 👑

A fun, slightly royal guide to Hyderabad's best hangouts: parks, lakes, eco parks, Irani chai cafes, biryani joints, heritage spots and things to do.

Kidhar jaana, miyan? Pick a category, search for what you're in the mood for, save your favourites, or hit **Surprise me** and let the app decide.

## Features

- Home screen with a Hyderabad skyline in line art, category shortcuts and swipeable rows of spots
- Explore screen with search and category filters
- Spot pages with the vibe, what it's good for and a button to open it in Google Maps
- Save spots with the heart, and find them again on the Saved screen
- "Surprise me" for when you can't decide
- White, app-style screens with gold and aubergine accents and line drawings of the Charminar, Golconda and more

## Run it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

To make a production build:

```bash
npm run build
npm run preview
```

## Adding a spot

All spots live in `src/data/spots.js`. Add a new object to the list:

```js
{
  id: 'my-new-spot',
  name: 'My New Spot',
  category: 'cafes', // parks, eco, cafes, food, heritage or activities
  area: 'Banjara Hills',
  vibe: 'One or two lines on why it is worth going.',
  tags: ['Tag one', 'Tag two'],
}
```

Categories, with their colours and emojis, are in `src/data/categories.js`.

## Built with

React and Vite.
