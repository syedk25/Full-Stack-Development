# Dark mode :

Enable in tailwind.config.js

```JSX
module.exports = {
  darkMode : 'class', // or 'media'
  // ....
}
```

Use in HTML

```JSX
<div class=" bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
	Dark Mode Content
</div>
```

## Customization :

Extend theme in tailwind.config.js

```jsx
module.exports = {
  theme : {
    extend : {
      colors : {
        brand: "#1da1f2",
      },
    fontFamily :{
      sans :['Inter', 'sans-serif'],
     },
    },
  },
}
```
