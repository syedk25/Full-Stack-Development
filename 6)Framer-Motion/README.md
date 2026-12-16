# Framer Motion

Animation library, describes how an element changes over time.

```WebAssembly
npm install framer-motion
```

# How it Work

```JSX
// 1) import
import {motion} from "frammer-motion"
```

```JSX
// 2) add motion keyword
<div>				{/* Becomes  */}    <motion.div>
   Hello        					      Hello 
</div>								    </motion.div>
```

```JSX
// 3) specify the values
<motion.div
  initial={  // befor animation
    opacity:0,
    x:1,
    y:1,
    scale:1,
    rotate:0
  } 
  animate={  // after animation
    opacity:0,
    x:2,
    y:2,
    scale:1.1,
    rotate:8
  }
  transition={ // how to change & feel
    duration: 0.5,
    delay:2,  // start after 2 seconds
  
    type: "tween", // default, no need to set values
    ease: "easeIn",
    ease: "easeOut",
	ease: "easeInOut",
    ease: "linear",

    type: "spring", // custom, need to set values
    stiffness: 100, // speed
    damping:20,     // bounce reduce
    mass:1          // bounce speed  
  } 
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.96 }}
  whileInView={{opacity:1}}
  
  viewPort={{ // what happen when element enter in viewport
    amount:0.5, // 50% control view amount
    once:true  // happen only one time
  }}
  // in simple
  animate={{
    x:[0,100,0],     // start | move | end
    x:[0,100,200,0]  // start | move-1 | move-2 | end
  }}
  
  >
  
</motion.div>
```

# Variants

javaScript object contain animation states

```JSX
// Group Animation

// 1) Create containerVariant
const containerVariant={
  hidden:{opacity:0,scale:1},
  visible:{opacity:1,scale:1.2},
  transition:{
    dalayChildren:0.2,
    stagerChildren:0.2
  }
}

// 2) Create itemVariant
const itemVariant={
  	hidden:{opacity:0,y=30},
  	visible:{opacity:1,y=0}
}

<motion.div variant={containerVariant},initial="hidden",animate:"visible">
  
  <motion.h1 variant={itemVariant},initial="hidden",animate: "visible">  
  	Hello
  </motion.h1>
  
</motion.div>
```

# Stager Children

 Display one after another

```WebAssembly
StaggerDirection:()
```
