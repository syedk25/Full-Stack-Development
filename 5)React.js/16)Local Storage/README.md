# Local Storage Example

This small React example saves one name in the browser. Type a name and select
**Save name**. Refresh the page to see it loaded again. Select **Clear saved
name** to remove it.

## The three basic operations

```js
localStorage.setItem('name', 'Alex') // Save a value
localStorage.getItem('name')         // Read a value
localStorage.removeItem('name')      // Delete a value
```

Local storage stores strings. It belongs to the current website and browser, so
it is not shared across devices. Do not store passwords or other sensitive
information in it.
