# JavaScript Hoisting, Lexical Environment & Scope — Explained in the Simplest Way

If you’ve ever seen JavaScript behave in a confusing way—like allowing you to access variables before declaring them—you’ve already encountered something called **hoisting**.

But hoisting alone is not enough to truly understand what’s happening behind the scenes.

To fully understand JavaScript execution, you need to connect three important concepts:

- Hoisting
- Lexical Environment
- Scope (Global vs Block)

Let’s break everything down in a simple and practical way.

---

## What is Hoisting?

Hoisting is JavaScript’s behavior where **variable and function declarations are moved to the top of their scope during the memory creation phase**.

This happens before the code actually starts executing.

### Example:

```javascript
console.log(x); // undefined
var x = 10;
```

At first glance, this looks like it should throw an error. But it doesn’t.

### What JavaScript actually does:

```javascript
var x = undefined;
console.log(x);
x = 10;
```

Only the **declaration is hoisted**, not the value.

That’s why instead of an error, you get `undefined`.

---

## How JavaScript Executes Code

JavaScript runs code in two phases:

1. **Memory Creation Phase**
   - Variables and functions are stored in memory
   - This is where hoisting happens

2. **Execution Phase**
   - Code runs line by line
   - Values are assigned

Understanding this is key to everything else.

---

## What is a Lexical Environment?

A lexical environment is a structure that JavaScript uses to manage scope and variable access.

In simple terms:

**Lexical Environment = Local Memory + Reference to Parent Environment**

Whenever an execution context is created (global or function), a lexical environment is also created.

---

### Example:

```javascript
function outer() {
  var a = 10;

  function inner() {
    console.log(a);
  }

  inner();
}

outer();
```

Here’s what happens:

- `outer` has its own memory → `{ a: 10 }`
- `inner` has its own memory → `{ }`
- But `inner` also has access to `outer`'s environment

So when `inner` tries to access `a`, it looks:

1. Inside itself
2. Then in its parent (`outer`)

This chain is called the **scope chain**.

---

## Global Scope vs Block Scope

### Global Scope (var)

```javascript
var a = 10;
```

- Stored in global memory
- Accessible anywhere in the program

---

### Block Scope (let and const)

```javascript
{
  let b = 20;
  const c = 30;
}
```

- Stored in a separate block memory
- Only accessible inside `{ }`

---

## Hoisting Difference: var vs let vs const

This is where most confusion happens.

### Example:

```javascript
console.log(a); // ReferenceError
console.log(b); // undefined

let a = 10;
var b = 100;
```

---

### What’s happening internally?

#### For `var b`:

- Memory allocated in global space
- Automatically initialized with `undefined`

So:

- You can access it before assignment
- Output is `undefined`

---

#### For `let a`:

- Memory allocated, but in a separate block space
- Not initialized

So:

- You cannot access it before assignment
- You get a `ReferenceError`

---

## Temporal Dead Zone (TDZ)

The Temporal Dead Zone is one of the most important concepts.

It explains why `let` and `const` behave differently.

**Definition:**

The Temporal Dead Zone is the time between when a variable is hoisted and when it is initialized.

---

### Example:

```javascript
console.log(a); // ReferenceError
let a = 10;
```

Even though `a` is already in memory:

- It is not initialized yet
- So accessing it causes an error

This time gap is called the **Temporal Dead Zone**

---

## What is a Block in JavaScript?

A block is simply a group of statements wrapped inside curly braces `{}`.

```javascript
{
  var a = 10;
  let b = 20;
  const c = 30;
}
```

### Important behavior:

- `var a` → stored in global scope
- `let b` and `const c` → stored in block scope

---

### Example:

```javascript
{
  var a = 10;
  let b = 20;
  const c = 30;
}

console.log(a); // works
console.log(b); // error
console.log(c); // error
```

This is why we say:

- `var` is function/global scoped
- `let` and `const` are block scoped

---

## Connecting Everything Together

Now let’s connect all concepts into one clear flow:

1. JavaScript creates a **Global Execution Context**
2. A **Lexical Environment** is created inside it
3. During the memory phase:
   - `var` variables are stored with `undefined`
   - `let` and `const` are stored but not initialized

4. During execution:
   - Values are assigned

5. If you try to access `let` or `const` before initialization:
   - You enter the Temporal Dead Zone
   - JavaScript throws a ReferenceError

---

## Final Understanding

JavaScript is not executing your code line by line the way you think.

Instead:

- It first prepares memory (hoisting)
- Then executes using scope and lexical environments

---

## One Line to Remember

Hoisting, lexical environment, and scope together define how JavaScript understands, stores, and executes your code.

---

## Why This Matters

If you understand these concepts:

- You will avoid common bugs
- Your mental model of JavaScript becomes clear
- You will write cleaner and more predictable code

---

This is not just theory. This is the foundation of how JavaScript actually works.
