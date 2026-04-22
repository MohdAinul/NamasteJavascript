🧠 Understanding JavaScript Execution Context (The Right Way)

If you’ve ever wondered how JavaScript actually runs your code, everything comes down to one core concept:

👉 Execution Context

⸻

🔥 What is Execution Context?

Execution Context is the environment where JavaScript code is evaluated and executed.

Think of it like a big container (or box) where your entire JavaScript program runs.

⸻

⚙️ Components of Execution Context

Every execution context has two main phases:

1️⃣ Memory Phase (Creation Phase)

Also called:

- Variable Environment

👉 In this phase, JavaScript allocates memory for variables and functions.

- Variables → assigned undefined
- Functions → stored with their entire code

⸻

2️⃣ Code Execution Phase

Also called:

- Thread of Execution

👉 In this phase, JavaScript executes code line by line

- Assigns actual values to variables
- Executes functions
- Performs calculations

⸻

⚡ Important Rule

JavaScript is:

👉 Single-threaded
👉 Synchronous

Meaning:

- Executes one line at a time
- Follows order (top → bottom)
- Moves to next line only after current line is finished

⸻

🧪 Example

var n = 2;

function square(num) {
var answer = num \* num;
return answer;
}

var result = square(4);

⸻

🔍 Step-by-Step Execution

🟢 Phase 1: Memory Creation
n → undefined
square → function code
result → undefined

🟢 Phase 2: Code Execution
n = 2

👉 Function square is already stored
result = square(4)

🚀 What Happens When Function is Called?

👉 When a function is invoked:
square(4)

🔁 A NEW Execution Context is created

⸻

Inside Function Execution Context:

🟢 Memory Phase
num → undefined
answer → undefined

🟢 Code Execution Phase
num = 4
answer = 16
return 16

👉 After return, control goes back to the global execution context

👉 Function execution context is deleted

⸻

📦 Call Stack (Very Important)

Managing multiple execution contexts is complex.

👉 JavaScript uses a Call Stack

⸻

🧠 What is Call Stack?

A stack that manages execution contexts

⸻

🔁 How it works:

1. Global Execution Context → pushed
2. Function call → new context pushed
3. Function ends → popped out

📊 Example Flow

Call Stack:

[ Global Execution Context ]
↓
[ square() Execution Context ]
↓
(pop after return)
↓
[ Global Execution Context ]

⸻

🎯 Key Takeaways

- Everything in JS runs inside an Execution Context
- It has two phases:
  - Memory Phase
  - Code Execution Phase
- Functions create new execution contexts
- Call Stack manages execution order
- JavaScript is single-threaded & synchronous

⸻

🚀 One-Line Summary

👉 “JavaScript first prepares memory, then executes code — managed by the call stack.”
