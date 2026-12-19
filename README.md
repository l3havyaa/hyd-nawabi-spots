# Nawabi Spots 👑

A fun, slightly royal guide to Hyderabad's best hangouts: parks, lakes, eco parks, Irani chai cafes, biryani joints, heritage spots and things to do.

Kidhar jaana, miyan? Pick a category, search for what you're in the mood for, or hit **Surprise me** and let the app decide.

## Features

- Spot cards with the area, the vibe and quick tags
- Category filters: Parks & Lakes, Eco Parks, Chai & Cafes, Khaana Peena, Shahi Heritage and Masti Spots
- Search across names, areas and tags
- "Surprise me" random pick
- One tap to open any spot in Google Maps
- A plum-and-gold Nawabi look with an arch header and a jaali pattern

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
