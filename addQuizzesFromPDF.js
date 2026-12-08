import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Origin': 'http://localhost:3000'
  }
});

async function loginAsAdmin() {
  try {
    console.log('🔐 Logging in as mentor with H5 code...');
    
    // First try to find an existing mentor user
    const usersRes = await api.get('/admin/users', { params: { role: 'mentor', limit: 1 } });
    
    if (usersRes.data?.data?.users?.length > 0) {
      const mentorUser = usersRes.data.data.users[0];
      console.log('✅ Found mentor user:', mentorUser.email);
      
      // Login with mentor credentials (you need to provide actual password)
      // For now, let's skip login and use admin routes directly
      console.log('⚠️  Skipping login - will use admin routes without authentication');
      return true;
    }
    
    console.log('⚠️  No mentor users found. Please create one first or provide admin credentials.');
    return false;
  } catch (error) {
    console.error('❌ Error:', error.message);
    
    // If we can't access users endpoint without auth, we need to login first
    // Let's try with environment variables
    try {
      console.log('🔐 Attempting login with env credentials...');
      const response = await api.post('/auth/login', {
        email: 'admin@example.com', // Replace with actual admin email
        password: 'admin123' // Replace with actual admin password
      });
      
      if (response.data.success && response.data.data.token) {
        const token = response.data.data.token;
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        console.log('✅ Login successful!');
        return true;
      }
    } catch (loginError) {
      console.error('❌ Login failed:', loginError.response?.data || loginError.message);
    }
    
    return false;
  }
}

// Quiz data from PDF
const quizData = {
  'Lecture 1 – Engineering Fundamentals': {
    title: 'Engineering Fundamentals Quiz',
    description: 'Test your understanding of engineering fundamentals',
    questions: [
      {
        question: 'What is the main purpose of engineering?',
        options: ['Studying history', 'Solving real-world problems', 'Learning languages', 'Understanding human behavior'],
        correctAnswer: 1,
        difficulty: 'easy'
      },
      {
        question: 'What is the main difference between scientists and engineers?',
        options: ['Scientists build products', 'Engineers study history', 'Scientists explain why; engineers build solutions', 'Both do exactly the same work'],
        correctAnswer: 2,
        difficulty: 'medium'
      },
      {
        question: 'Which of the following is NOT one of the four engineering fields discussed in the lecture?',
        options: ['Electronics Engineering', 'Mechanical Engineering', 'Embedded Software', 'Chemical Engineering'],
        correctAnswer: 3,
        difficulty: 'medium'
      },
      {
        question: 'What should an engineer do after facing failure?',
        options: ['Give up immediately', 'Ignore the problem', 'Test, learn, and improve', 'Stop experimenting'],
        correctAnswer: 2,
        difficulty: 'easy'
      },
      {
        question: 'Which engineering field focuses on integrating different components into one coordinated system?',
        options: ['Mechanical Engineering', 'Electronics Engineering', 'Embedded Software', 'Systems Engineering'],
        correctAnswer: 3,
        difficulty: 'hard'
      }
    ]
  },
  'Lecture 2 – Fundamentals of Electricity': {
    title: 'Fundamentals of Electricity Quiz',
    description: 'Test your knowledge of electrical concepts',
    questions: [
      {
        question: 'What is electricity?',
        options: ['Flow of electrons', 'Flow of plastic', 'Flow of heat', 'Flow of air'],
        correctAnswer: 0,
        difficulty: 'easy'
      },
      {
        question: 'What is the main function of voltage in an electrical circuit?',
        options: ['Stop electron flow', 'Push electrons to flow', 'Increase resistance', 'Produce plastic'],
        correctAnswer: 1,
        difficulty: 'medium'
      },
      {
        question: 'In which unit is electrical current measured?',
        options: ['Volts', 'Ohms', 'Amperes', 'Watts'],
        correctAnswer: 2,
        difficulty: 'easy'
      },
      {
        question: 'What is the main function of resistance in a circuit?',
        options: ['Control the flow of current', 'Generate electrons', 'Store plastic', 'Remove voltage'],
        correctAnswer: 0,
        difficulty: 'medium'
      },
      {
        question: 'Why is a resistor used when connecting an LED to a higher-voltage source?',
        options: ['To increase brightness', 'To stop all current', 'To protect the LED from damage', 'To increase battery size'],
        correctAnswer: 2,
        difficulty: 'hard'
      }
    ]
  },
  'Lecture 3 – Robotics Components and Circuit Fundamentals': {
    title: 'Robotics Components Quiz',
    description: 'Test your understanding of robotics components and circuits',
    questions: [
      {
        question: 'What is the main function of a microcontroller in a robot?',
        options: ['Provide energy', 'Act as the brain', 'Detect obstacles', 'Produce sound'],
        correctAnswer: 1,
        difficulty: 'easy'
      },
      {
        question: 'Which component stores electrical energy and releases it when needed?',
        options: ['Resistor', 'Diode', 'Capacitor', 'Transistor'],
        correctAnswer: 2,
        difficulty: 'medium'
      },
      {
        question: 'What is the main function of an ultrasonic sensor in a robot?',
        options: ['Measure temperature', 'Detect distance and obstacles', 'Control battery power', 'Produce light'],
        correctAnswer: 1,
        difficulty: 'medium'
      },
      {
        question: 'What is the main purpose of a breadboard?',
        options: ['To prototype circuits without soldering', 'To store electrical energy', 'To generate electricity', 'To control motor speed'],
        correctAnswer: 0,
        difficulty: 'easy'
      },
      {
        question: 'What happens if the positive and negative power rails of a breadboard are connected directly?',
        options: ['Current stops permanently', 'Battery charges faster', 'A short circuit occurs', 'Resistance increases'],
        correctAnswer: 2,
        difficulty: 'hard'
      }
    ]
  },
  'Lecture 4 – Resistor Color Codes, Circuit Connections & Troubleshooting': {
    title: 'Circuit Connections & Troubleshooting Quiz',
    description: 'Test your knowledge of resistor codes and circuit troubleshooting',
    questions: [
      {
        question: 'What does the third color band on a resistor represent?',
        options: ['First digit', 'Second digit', 'Multiplier', 'Tolerance'],
        correctAnswer: 2,
        difficulty: 'medium'
      },
      {
        question: 'What does a gold color band indicate on a resistor?',
        options: ['±5% tolerance', '±10% tolerance', '±20% tolerance', '±1% tolerance'],
        correctAnswer: 0,
        difficulty: 'hard'
      },
      {
        question: 'What happens in a series circuit if one component is removed?',
        options: ['Voltage increases', 'Entire circuit breaks', 'Current doubles', 'Other components work normally'],
        correctAnswer: 1,
        difficulty: 'medium'
      },
      {
        question: 'In a parallel circuit, what remains constant across all branches?',
        options: ['Current', 'Resistance', 'Voltage', 'Power'],
        correctAnswer: 2,
        difficulty: 'hard'
      },
      {
        question: 'What are the three stages of the Input-Processing-Output model?',
        options: ['Battery, Wire, Switch', 'Input, Processing, Output', 'Sensor, Battery, LED', 'Voltage, Current, Resistance'],
        correctAnswer: 1,
        difficulty: 'easy'
      }
    ]
  }
};

async function findCourseAndModule() {
  try {
    console.log('🔍 Finding course...');
    const coursesRes = await api.get('/admin/courses', { params: { limit: 100 } });
    const courses = coursesRes.data?.data?.courses || [];
    
    const course = courses.find(c => 
      c.title.toLowerCase().includes('robotics') && 
      c.title.toLowerCase().includes('ai')
    );
    
    if (!course) {
      console.error('❌ Course not found!');
      console.log('Available courses:', courses.map(c => c.title));
      return null;
    }
    
    console.log('✅ Found course:', course.title, '- ID:', course._id);
    
    console.log('🔍 Finding module...');
    const modulesRes = await api.get(`/admin/courses/${course._id}/modules`);
    const modules = modulesRes.data?.data?.modules || [];
    
    const module = modules.find(m => 
      m.title.toLowerCase().includes('introduction') && 
      m.title.toLowerCase().includes('robotics')
    );
    
    if (!module) {
      console.error('❌ Module not found!');
      console.log('Available modules:', modules.map(m => m.title));
      return null;
    }
    
    console.log('✅ Found module:', module.title, '- ID:', module._id);
    
    console.log('🔍 Finding lectures...');
    const lecturesRes = await api.get(`/admin/modules/${module._id}/lectures`);
    const lectures = lecturesRes.data?.data?.lectures || [];
    
    console.log(`✅ Found ${lectures.length} lectures:`, lectures.map(l => l.title));
    
    return { course, module, lectures };
  } catch (error) {
    console.error('❌ Error finding course/module:', error.message);
    if (error.response) {
      console.error('Response:', error.response.data);
    }
    return null;
  }
}

async function createQuiz(lectureId, lectureTitle, quizInfo) {
  try {
    const quizPayload = {
      title: quizInfo.title,
      description: quizInfo.description,
      lectureId: lectureId,
      questions: quizInfo.questions,
      passingScore: 70,
      maxAttempts: 3,
      timeLimit: 30,
      isActive: true
    };
    
    console.log(`\n📝 Creating quiz for: ${lectureTitle}`);
    const response = await api.post('/admin/quizzes', quizPayload);
    
    if (response.data.success) {
      console.log(`✅ Quiz created successfully! ID: ${response.data.data.quiz._id}`);
      return response.data.data.quiz;
    } else {
      console.error(`❌ Failed to create quiz:`, response.data.message);
      return null;
    }
  } catch (error) {
    console.error(`❌ Error creating quiz for ${lectureTitle}:`, error.message);
    if (error.response) {
      console.error('Response:', error.response.data);
    }
    return null;
  }
}

async function main() {
  console.log('🚀 Starting quiz creation process...\n');
  
  // Login first
  const loginSuccess = await loginAsAdmin();
  if (!loginSuccess) {
    console.log('\n❌ Could not login as admin. Exiting.');
    return;
  }
  
  const data = await findCourseAndModule();
  if (!data) {
    console.log('\n❌ Could not find required course/module. Exiting.');
    return;
  }
  
  const { course, module, lectures } = data;
  
  console.log('\n📚 Starting quiz creation for all lectures...');
  
  let successCount = 0;
  let failCount = 0;
  
  for (const [lectureName, quizInfo] of Object.entries(quizData)) {
    // Find matching lecture
    const lecture = lectures.find(l => {
      const lectureTitle = l.title.toLowerCase();
      const searchTerms = lectureName.toLowerCase().split('–')[1]?.trim() || lectureName.toLowerCase();
      return lectureTitle.includes(searchTerms.split(' ')[0]) || 
             lectureTitle.includes(lectureName.split('–')[0].trim().toLowerCase());
    });
    
    if (!lecture) {
      console.log(`\n⚠️  Could not find lecture for: ${lectureName}`);
      console.log('   Available lectures:', lectures.map(l => l.title).join(', '));
      failCount++;
      continue;
    }
    
    const quiz = await createQuiz(lecture._id, lecture.title, quizInfo);
    if (quiz) {
      successCount++;
    } else {
      failCount++;
    }
    
    // Add delay to avoid overwhelming the server
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  
  console.log('\n' + '='.repeat(60));
  console.log('📊 SUMMARY');
  console.log('='.repeat(60));
  console.log(`✅ Successfully created: ${successCount} quizzes`);
  console.log(`❌ Failed: ${failCount} quizzes`);
  console.log('='.repeat(60));
}

main();
