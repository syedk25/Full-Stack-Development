## What is React ?

> **1)It's a open source javaScript library. ( collection of pre-written code, completely cutomizable )
> 2)Used to build , fast ,scalable and interactive and SIP (single page application) user-interfaces
> 3)Developed by facebook.**

## What are the Features of React;

[ 1.component based architecture;](</home/syed/Projects/Full-Stack-Development/5)React.js/1)basic of component/readme.md>)

		--> each part of the application built individually/seperately as component.

		--> it makes the application easier to maintain.

2. Virtual DOM;

   1. React creates light weight copy of the original DOM, and compare it with previous version, To update the only changed parts, to improve performance.
   2. it's called reconciliation.
3. JSX;

   1. Allow user to write HTML directly inside the javaScript
4. Declarative/imperative programming;

   1. how the UI should look like
   2. how the UI should change
5. Hooks;

   1. always start with use keyword
   2. Special function to use React features
   3. inside the functional components
   4. [useState()](/home/syed/Projects/Full-Stack-Development/5) , [useContext()](/home/syed/Projects/Full-Stack-Development/5) useRef() , useEffect(), useMemo(), useCallback()

## How to Create React project;

```WebAssembly
npm create vite@latest my-react-app
```

### Install Dependency;

```WebAssembly
npm install
```

### Start Server;

```WebAssembly
npm run dev
```

## Vite.js

1. Built tool
2. Automatically handle repeated tasks, such as ( packaging, compiling, testing, and dependency management)

##### Features;

1. instant server start.
2. HMR (hot module replacemen); update changes immediately without reloading webpage.
