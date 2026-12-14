# ContextApi

1. allow to share data globally across components without propdrilling.

##### Following Hooks are used;

	1) createContext() : used to create context object

	2) useContext() : used to consume context

##### Steps;

1. create

```WebAssembly
import { createContext} from "react";

export const userContext= createContext();
```

1. provide (wrap the components can acsess the context with created context )

```WebAssembly
let user={id:1,name:"alex"}

<userContext.Provider value={user}
	<App/>
<userContext.Provider/>
```

1. consume

```WebAssembly
import {theme} from '../App'


let { user } = useContext(userContext);
```

(or)

```WebAssembly
<userContext.Consumer>
  {({ user }) => (
            <p>UserName: {user.uname}</p>
    )}
</userContext.Consumer>
```
