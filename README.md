# Nawabi Spots 👑

A fun, slightly royal guide to Hyderabad's best hangouts: parks, lakes, eco parks, Irani chai cafes, biryani joints, heritage spots and things to do.

Kidhar jaana, miyan? Pick a category, search for what you're in the mood for, save your favourites, or hit **Surprise me** and let the app decide.

## Features

- Home screen with a Hyderabad hero, a line-art skyline and category tabs that switch what's shown below
- Mood shortcuts like Date night, Family day, Budget and Old City
- Trails: sets of spots that go well together on one outing, shown as a numbered route
- Swipeable rows of spot cards, "Best of Hyderabad" picks and an "Explore more" section per category
- Explore screen with search, category and mood filters, and a grid or list view
- Spot pages with the vibe, what it's good for and a button to open it in Google Maps
- Save spots with the heart and find them again on the Saved screen
- "Surprise me" for when you can't decide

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

Categories live in `src/data/categories.js`, trails in `src/data/trails.js` and mood shortcuts in `src/data/moods.js`.

## Built with

React and Vite.
