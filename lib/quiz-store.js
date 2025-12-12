// Shared quiz store - in a real app, this would be a database
// Using a global variable to ensure data persists across requests

// Initialize global quizzes if not exists
if (typeof global !== 'undefined' && !global.quizzes) {
  global.quizzes = [
    {
      id: 1,
      title: "JavaScript Fundamentals",
      description: "Test your knowledge of JavaScript basics",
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
        }
      ],
      createdAt: new Date().toISOString()
    },
    {
      id: 2,
      title: "React Basics",
      description: "Test your React knowledge",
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
        }
      ],
      createdAt: new Date().toISOString()
    }
  ];
} else if (typeof global === 'undefined') {
  // Fallback for environments where global is not available
  if (typeof window !== 'undefined') {
    window.quizzes = window.quizzes || [];
  }
}

// Get the quiz storage
const getQuizStorage = () => {
  if (typeof global !== 'undefined') {
    return global.quizzes || [];
  }
  if (typeof window !== 'undefined') {
    return window.quizzes || [];
  }
  return [];
};

// Set the quiz storage
const setQuizStorage = (quizzes) => {
  if (typeof global !== 'undefined') {
    global.quizzes = quizzes;
  }
  if (typeof window !== 'undefined') {
    window.quizzes = quizzes;
  }
};

export const getQuizzes = () => {
  const quizzes = getQuizStorage();
  console.log('Getting quizzes, total count:', quizzes.length);
  return quizzes;
};

export const getQuizById = (id) => {
  const quizzes = getQuizStorage();
  const quiz = quizzes.find(q => q.id === parseInt(id));
  console.log('Getting quiz by ID:', id, 'Found:', !!quiz);
  return quiz;
};

export const addQuiz = (quiz) => {
  console.log('Adding new quiz:', quiz.title);
  
  const questionsWithIds = quiz.questions.map((question, index) => ({
    ...question,
    id: index + 1
  }));
  
  const newQuiz = {
    ...quiz,
    id: Date.now(),
    questions: questionsWithIds,
    createdAt: new Date().toISOString()
  };
  
  const quizzes = getQuizStorage();
  quizzes.push(newQuiz);
  setQuizStorage(quizzes);
  
  console.log('Quiz added successfully. Total quizzes:', quizzes.length);
  console.log('New quiz ID:', newQuiz.id);
  
  return newQuiz;
};

export const deleteQuiz = (id) => {
  const quizzes = getQuizStorage();
  const index = quizzes.findIndex(q => q.id === parseInt(id));
  if (index !== -1) {
    quizzes.splice(index, 1);
    setQuizStorage(quizzes);
    console.log('Quiz deleted. Remaining quizzes:', quizzes.length);
    return true;
  }
  return false;
};

// Debug function to log all quizzes
export const debugQuizzes = () => {
  const quizzes = getQuizStorage();
  console.log('=== DEBUG: All Quizzes ===');
  quizzes.forEach((quiz, index) => {
    console.log(`${index + 1}. ID: ${quiz.id}, Title: ${quiz.title}`);
  });
  console.log('========================');
};
