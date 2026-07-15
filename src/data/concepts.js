/**
 * concepts.js
 * All content for the three concept sections lives here.
 * The ConceptCard component is data-driven: pass one of these
 * objects in as props and it renders the full section.
 */

export const concepts = [
  {
    id: 'conditions',
    icon: '🔀',
    title: 'Conditions',
    tagline: 'Helping your program make decisions.',
    definition:
      'A condition lets your code choose what to do based on whether something is true or false.',
    analogy:
      'Real life: "If it is raining, take an umbrella. Otherwise, wear sunglasses."',
    color: 'var(--color-conditions)',
    code: `let number = -5;

if (number > 0) {
  console.log("The number is positive.");
} else if (number < 0) {
  console.log("The number is negative.");
} else {
  console.log("The number is zero.");
}`,
    steps: [
      'We store a value (-5) in the variable called number.',
      'The if checks: is number greater than 0? No, so we skip ahead.',
      'The else if checks: is number less than 0? Yes, -5 < 0.',
      'It runs that block and prints "The number is negative."',
      'If neither was true, the final else would handle the zero case.',
    ],
  },
  {
    id: 'loops',
    icon: '🔁',
    title: 'Loops',
    tagline: 'Repeating actions without repeating yourself.',
    definition:
      'A loop runs the same block of code again and again, a fixed number of times or until a condition changes.',
    analogy:
      'Real life: "Keep walking until you reach the front door."',
    color: 'var(--color-loops)',
    code: `// A for loop: perfect when you know how many times to repeat
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// A while loop: perfect when you repeat until something changes
let count = 1;
while (count <= 5) {
  console.log(count);
  count++;
}`,
    steps: [
      'The for loop starts with i = 1 and runs as long as i <= 5.',
      'Each round it prints i, then increases i by 1 (i++).',
      'So it prints 1, 2, 3, 4, 5 and then stops.',
      'The while loop does the same thing using a count variable.',
      'It checks the condition first, prints, then adds 1 to count.',
    ],
  },
  {
    id: 'functions',
    icon: '🧩',
    title: 'Functions',
    tagline: 'Reusable bundles of code you can call by name.',
    definition:
      'A function is a named block of code you can run whenever you need it, optionally giving it inputs and getting a result back.',
    analogy:
      'Real life: a vending machine — you press a button (call it), put in your choice, and get a drink out.',
    color: 'var(--color-functions)',
    code: `function greet(name) {
  return "Hello, " + name + "!";
}

let message = greet("Liza");
console.log(message); // Hello, Liza!`,
    steps: [
      'function greet(name) creates a reusable block named greet.',
      '(name) is an input — a value you pass in when you call it.',
      'return sends back the greeting text as the result.',
      'Calling greet("Liza") produces "Hello, Liza!".',
      'We save that result in message, then print it to the console.',
    ],
  },
]