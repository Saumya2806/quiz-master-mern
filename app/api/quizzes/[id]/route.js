// Same quiz data as the main route
let quizzes = [
  {
    id: 1,
    title: "JavaScript Fundamentals",
    description: "Test your knowledge of JavaScript basics and core concepts",
    category: "Programming",
    difficulty: "Beginner",
    questions: [
      {
        id: 1,
        question: "What is the correct way to declare a variable in JavaScript?",
        options: ["var x = 5;", "variable x = 5;", "v x = 5;", "declare x = 5;"],
        correctAnswer: 0
      },
      {
        id: 2,
        question: "Which method is used to add an element to the end of an array?",
        options: ["push()", "add()", "append()", "insert()"],
        correctAnswer: 0
      },
      {
        id: 3,
        question: "What does '===' operator do in JavaScript?",
        options: ["Assignment", "Comparison without type checking", "Strict equality comparison", "Not equal"],
        correctAnswer: 2
      },
      {
        id: 4,
        question: "Which of the following is NOT a JavaScript data type?",
        options: ["String", "Boolean", "Float", "Number"],
        correctAnswer: 2
      },
      {
        id: 5,
        question: "How do you create a function in JavaScript?",
        options: ["function myFunction() {}", "create myFunction() {}", "def myFunction() {}", "function = myFunction() {}"],
        correctAnswer: 0
      },
      {
        id: 6,
        question: "What is the correct way to write a JavaScript array?",
        options: ["var colors = 'red', 'green', 'blue'", "var colors = (1:'red', 2:'green', 3:'blue')", "var colors = ['red', 'green', 'blue']", "var colors = 1 = ('red'), 2 = ('green'), 3 = ('blue')"],
        correctAnswer: 2
      },
      {
        id: 7,
        question: "How do you write 'Hello World' in an alert box?",
        options: ["alertBox('Hello World');", "msg('Hello World');", "alert('Hello World');", "msgBox('Hello World');"],
        correctAnswer: 2
      },
      {
        id: 8,
        question: "Which event occurs when the user clicks on an HTML element?",
        options: ["onchange", "onclick", "onmouseclick", "onmouseover"],
        correctAnswer: 1
      },
      {
        id: 9,
        question: "How do you declare a JavaScript variable?",
        options: ["variable carName;", "v carName;", "var carName;", "declare carName;"],
        correctAnswer: 2
      },
      {
        id: 10,
        question: "Which operator is used to assign a value to a variable?",
        options: ["*", "=", "x", "-"],
        correctAnswer: 1
      },
      {
        id: 11,
        question: "What will the following code return: Boolean(10 > 9)",
        options: ["true", "false", "NaN", "undefined"],
        correctAnswer: 0
      },
      {
        id: 12,
        question: "Which method can be used to find the length of a string?",
        options: ["getSize()", "length()", "getLength()", "length"],
        correctAnswer: 3
      },
      {
        id: 13,
        question: "What is the correct way to write a JavaScript object?",
        options: ["var person = {firstName: 'John', lastName: 'Doe'};", "var person = {firstName = 'John', lastName = 'Doe'};", "var person = (firstName: 'John', lastName: 'Doe');", "var person = (firstName = 'John', lastName = 'Doe');"],
        correctAnswer: 0
      },
      {
        id: 14,
        question: "Which method is used to remove the last element from an array?",
        options: ["pop()", "remove()", "delete()", "removeLast()"],
        correctAnswer: 0
      },
      {
        id: 15,
        question: "What does 'NaN' stand for?",
        options: ["Not a Null", "Not a Number", "No and No", "Null and Null"],
        correctAnswer: 1
      }
    ],
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    title: "React Fundamentals",
    description: "Master the basics of React library and component development",
    category: "Programming",
    difficulty: "Intermediate",
    questions: [
      {
        id: 1,
        question: "What is JSX?",
        options: ["JavaScript XML", "Java Syntax Extension", "JSON Extension", "JavaScript Extension"],
        correctAnswer: 0
      },
      {
        id: 2,
        question: "Which hook is used for state management in functional components?",
        options: ["useEffect", "useState", "useContext", "useReducer"],
        correctAnswer: 1
      },
      {
        id: 3,
        question: "What is the virtual DOM?",
        options: ["A copy of the real DOM kept in memory", "A new version of HTML", "A JavaScript framework", "A CSS preprocessor"],
        correctAnswer: 0
      },
      {
        id: 4,
        question: "How do you pass data from parent to child component?",
        options: ["Using state", "Using props", "Using context", "Using refs"],
        correctAnswer: 1
      },
      {
        id: 5,
        question: "What is the purpose of useEffect hook?",
        options: ["To manage state", "To handle side effects", "To create components", "To style components"],
        correctAnswer: 1
      },
      {
        id: 6,
        question: "Which method is used to update state in class components?",
        options: ["updateState()", "changeState()", "setState()", "modifyState()"],
        correctAnswer: 2
      },
      {
        id: 7,
        question: "What is a React component?",
        options: ["A JavaScript function or class", "An HTML element", "A CSS class", "A database table"],
        correctAnswer: 0
      },
      {
        id: 8,
        question: "How do you handle events in React?",
        options: ["Using event handlers", "Using addEventListener", "Using jQuery", "Using vanilla JavaScript"],
        correctAnswer: 0
      },
      {
        id: 9,
        question: "What is the key prop used for in React lists?",
        options: ["Styling", "Unique identification", "Event handling", "State management"],
        correctAnswer: 1
      },
      {
        id: 10,
        question: "Which hook is used for performance optimization?",
        options: ["useState", "useEffect", "useMemo", "useContext"],
        correctAnswer: 2
      },
      {
        id: 11,
        question: "What is React Router used for?",
        options: ["State management", "Styling", "Navigation", "API calls"],
        correctAnswer: 2
      },
      {
        id: 12,
        question: "How do you create a ref in React?",
        options: ["useRef()", "createRef()", "Both A and B", "makeRef()"],
        correctAnswer: 2
      }
    ],
    createdAt: new Date().toISOString()
  },
  {
    id: 3,
    title: "General Science Quiz",
    description: "Test your knowledge of basic science concepts across physics, chemistry, and biology",
    category: "Science",
    difficulty: "Beginner",
    questions: [
      {
        id: 1,
        question: "What is the chemical symbol for water?",
        options: ["H2O", "CO2", "NaCl", "O2"],
        correctAnswer: 0
      },
      {
        id: 2,
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correctAnswer: 1
      },
      {
        id: 3,
        question: "What is the speed of light in vacuum?",
        options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "600,000 km/s"],
        correctAnswer: 0
      },
      {
        id: 4,
        question: "Which gas makes up most of Earth's atmosphere?",
        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
        correctAnswer: 2
      },
      {
        id: 5,
        question: "What is the smallest unit of matter?",
        options: ["Molecule", "Atom", "Cell", "Electron"],
        correctAnswer: 1
      },
      {
        id: 6,
        question: "Which organ in the human body produces insulin?",
        options: ["Liver", "Kidney", "Pancreas", "Heart"],
        correctAnswer: 2
      },
      {
        id: 7,
        question: "What is the hardest natural substance on Earth?",
        options: ["Gold", "Iron", "Diamond", "Platinum"],
        correctAnswer: 2
      },
      {
        id: 8,
        question: "How many bones are there in an adult human body?",
        options: ["206", "208", "210", "204"],
        correctAnswer: 0
      },
      {
        id: 9,
        question: "What is the process by which plants make their food?",
        options: ["Respiration", "Photosynthesis", "Digestion", "Fermentation"],
        correctAnswer: 1
      },
      {
        id: 10,
        question: "Which blood type is known as the universal donor?",
        options: ["A", "B", "AB", "O"],
        correctAnswer: 3
      },
      {
        id: 11,
        question: "What is the largest organ in the human body?",
        options: ["Brain", "Liver", "Skin", "Lungs"],
        correctAnswer: 2
      },
      {
        id: 12,
        question: "Which force keeps planets in orbit around the sun?",
        options: ["Magnetic force", "Gravitational force", "Electric force", "Nuclear force"],
        correctAnswer: 1
      },
      {
        id: 13,
        question: "What is the pH of pure water?",
        options: ["6", "7", "8", "9"],
        correctAnswer: 1
      },
      {
        id: 14,
        question: "Which vitamin is produced when skin is exposed to sunlight?",
        options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
        correctAnswer: 3
      },
      {
        id: 15,
        question: "What is the most abundant element in the universe?",
        options: ["Oxygen", "Carbon", "Hydrogen", "Helium"],
        correctAnswer: 2
      }
    ],
    createdAt: new Date().toISOString()
  },
  {
    id: 4,
    title: "World History Quiz",
    description: "Journey through major historical events and civilizations",
    category: "History",
    difficulty: "Intermediate",
    questions: [
      {
        id: 1,
        question: "In which year did World War II end?",
        options: ["1944", "1945", "1946", "1947"],
        correctAnswer: 1
      },
      {
        id: 2,
        question: "Who was the first person to walk on the moon?",
        options: ["Buzz Aldrin", "Neil Armstrong", "John Glenn", "Alan Shepard"],
        correctAnswer: 1
      },
      {
        id: 3,
        question: "Which ancient wonder of the world was located in Alexandria?",
        options: ["Hanging Gardens", "Colossus of Rhodes", "Lighthouse of Alexandria", "Temple of Artemis"],
        correctAnswer: 2
      },
      {
        id: 4,
        question: "The French Revolution began in which year?",
        options: ["1789", "1799", "1779", "1769"],
        correctAnswer: 0
      },
      {
        id: 5,
        question: "Who was known as the 'Iron Lady'?",
        options: ["Queen Elizabeth II", "Margaret Thatcher", "Indira Gandhi", "Golda Meir"],
        correctAnswer: 1
      },
      {
        id: 6,
        question: "Which empire was ruled by Julius Caesar?",
        options: ["Greek Empire", "Roman Empire", "Persian Empire", "Byzantine Empire"],
        correctAnswer: 1
      },
      {
        id: 7,
        question: "The Berlin Wall fell in which year?",
        options: ["1987", "1988", "1989", "1990"],
        correctAnswer: 2
      },
      {
        id: 8,
        question: "Who wrote 'The Communist Manifesto'?",
        options: ["Vladimir Lenin", "Karl Marx", "Joseph Stalin", "Leon Trotsky"],
        correctAnswer: 1
      },
      {
        id: 9,
        question: "Which civilization built Machu Picchu?",
        options: ["Aztec", "Maya", "Inca", "Olmec"],
        correctAnswer: 2
      },
      {
        id: 10,
        question: "The American Civil War ended in which year?",
        options: ["1863", "1864", "1865", "1866"],
        correctAnswer: 2
      },
      {
        id: 11,
        question: "Who was the first President of the United States?",
        options: ["Thomas Jefferson", "John Adams", "George Washington", "Benjamin Franklin"],
        correctAnswer: 2
      },
      {
        id: 12,
        question: "The Renaissance period began in which country?",
        options: ["France", "Germany", "Italy", "Spain"],
        correctAnswer: 2
      },
      {
        id: 13,
        question: "Which explorer is credited with discovering America?",
        options: ["Vasco da Gama", "Christopher Columbus", "Ferdinand Magellan", "Marco Polo"],
        correctAnswer: 1
      },
      {
        id: 14,
        question: "The Great Wall of China was primarily built to defend against which group?",
        options: ["Mongols", "Japanese", "Koreans", "Russians"],
        correctAnswer: 0
      }
    ],
    createdAt: new Date().toISOString()
  },
  {
    id: 5,
    title: "Mathematics Fundamentals",
    description: "Test your mathematical skills with algebra, geometry, and basic calculations",
    category: "Mathematics",
    difficulty: "Beginner",
    questions: [
      {
        id: 1,
        question: "What is 15 + 27?",
        options: ["42", "41", "43", "40"],
        correctAnswer: 0
      },
      {
        id: 2,
        question: "What is the square root of 64?",
        options: ["6", "7", "8", "9"],
        correctAnswer: 2
      },
      {
        id: 3,
        question: "If x + 5 = 12, what is x?",
        options: ["6", "7", "8", "17"],
        correctAnswer: 1
      },
      {
        id: 4,
        question: "What is 12 × 8?",
        options: ["94", "95", "96", "97"],
        correctAnswer: 2
      },
      {
        id: 5,
        question: "What is the area of a rectangle with length 6 and width 4?",
        options: ["20", "22", "24", "26"],
        correctAnswer: 2
      },
      {
        id: 6,
        question: "What is 144 ÷ 12?",
        options: ["11", "12", "13", "14"],
        correctAnswer: 1
      },
      {
        id: 7,
        question: "What is the perimeter of a square with side length 5?",
        options: ["15", "20", "25", "30"],
        correctAnswer: 1
      },
      {
        id: 8,
        question: "What is 2³ (2 to the power of 3)?",
        options: ["6", "8", "9", "12"],
        correctAnswer: 1
      },
      {
        id: 9,
        question: "What is 50% of 80?",
        options: ["30", "35", "40", "45"],
        correctAnswer: 2
      },
      {
        id: 10,
        question: "What is the sum of angles in a triangle?",
        options: ["90°", "180°", "270°", "360°"],
        correctAnswer: 1
      },
      {
        id: 11,
        question: "What is 7 × 9?",
        options: ["61", "62", "63", "64"],
        correctAnswer: 2
      },
      {
        id: 12,
        question: "If a circle has a radius of 3, what is its diameter?",
        options: ["3", "6", "9", "12"],
        correctAnswer: 1
      },
      {
        id: 13,
        question: "What is 100 - 37?",
        options: ["63", "64", "65", "66"],
        correctAnswer: 0
      },
      {
        id: 14,
        question: "What is 0.5 as a fraction?",
        options: ["1/3", "1/2", "2/3", "3/4"],
        correctAnswer: 1
      },
      {
        id: 15,
        question: "What is the next number in the sequence: 2, 4, 6, 8, ?",
        options: ["9", "10", "11", "12"],
        correctAnswer: 1
      }
    ],
    createdAt: new Date().toISOString()
  },
  {
    id: 6,
    title: "Geography Challenge",
    description: "Explore world geography, capitals, countries, and landmarks",
    category: "Geography",
    difficulty: "Intermediate",
    questions: [
      {
        id: 1,
        question: "What is the capital of Australia?",
        options: ["Sydney", "Melbourne", "Canberra", "Perth"],
        correctAnswer: 2
      },
      {
        id: 2,
        question: "Which is the longest river in the world?",
        options: ["Amazon", "Nile", "Mississippi", "Yangtze"],
        correctAnswer: 1
      },
      {
        id: 3,
        question: "How many continents are there?",
        options: ["5", "6", "7", "8"],
        correctAnswer: 2
      },
      {
        id: 4,
        question: "Which country has the most time zones?",
        options: ["Russia", "USA", "China", "Canada"],
        correctAnswer: 0
      },
      {
        id: 5,
        question: "What is the smallest country in the world?",
        options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
        correctAnswer: 1
      },
      {
        id: 6,
        question: "Which mountain range contains Mount Everest?",
        options: ["Andes", "Rocky Mountains", "Alps", "Himalayas"],
        correctAnswer: 3
      },
      {
        id: 7,
        question: "What is the capital of Canada?",
        options: ["Toronto", "Vancouver", "Ottawa", "Montreal"],
        correctAnswer: 2
      },
      {
        id: 8,
        question: "Which desert is the largest in the world?",
        options: ["Sahara", "Gobi", "Kalahari", "Antarctica"],
        correctAnswer: 3
      },
      {
        id: 9,
        question: "Which country is known as the Land of the Rising Sun?",
        options: ["China", "Japan", "South Korea", "Thailand"],
        correctAnswer: 1
      },
      {
        id: 10,
        question: "What is the deepest ocean trench?",
        options: ["Puerto Rico Trench", "Java Trench", "Mariana Trench", "Peru-Chile Trench"],
        correctAnswer: 2
      },
      {
        id: 11,
        question: "Which African country was never colonized?",
        options: ["Ethiopia", "Liberia", "Both A and B", "Morocco"],
        correctAnswer: 2
      },
      {
        id: 12,
        question: "What is the largest island in the world?",
        options: ["Australia", "Greenland", "New Guinea", "Borneo"],
        correctAnswer: 1
      },
      {
        id: 13,
        question: "Which strait separates Europe and Africa?",
        options: ["Bering Strait", "Strait of Gibraltar", "Strait of Hormuz", "Bass Strait"],
        correctAnswer: 1
      }
    ],
    createdAt: new Date().toISOString()
  }
];

export async function GET(request, { params }) {
  try {
    console.log('API: GET /api/quizzes/[id] - Looking for quiz ID:', params.id);
    const quiz = quizzes.find(q => q.id === parseInt(params.id));
    
    if (!quiz) {
      console.log('API: Quiz not found with ID:', params.id);
      console.log('API: Available quiz IDs:', quizzes.map(q => q.id));
      return Response.json({ error: 'Quiz not found' }, { status: 404 });
    }
    
    console.log('API: Found quiz:', quiz.title);
    return Response.json(quiz);
  } catch (error) {
    console.error('API: Error in GET /api/quizzes/[id]:', error);
    return Response.json({ error: 'Failed to fetch quiz', details: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const index = quizzes.findIndex(q => q.id === parseInt(params.id));
    
    if (index === -1) {
      return Response.json({ error: 'Quiz not found' }, { status: 404 });
    }
    
    const deletedQuiz = quizzes.splice(index, 1)[0];
    console.log('API: Deleted quiz:', deletedQuiz.title);
    console.log('API: Remaining quizzes:', quizzes.length);
    
    return Response.json({ message: 'Quiz deleted successfully' });
  } catch (error) {
    console.error('API: Error in DELETE /api/quizzes/[id]:', error);
    return Response.json({ error: 'Failed to delete quiz', details: error.message }, { status: 500 });
  }
}
