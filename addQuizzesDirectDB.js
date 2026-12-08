import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

// Import models
import Course from './src/models/Course.js';
import Module from './src/models/Module.js';
import Resource from './src/models/Resource.js';
import Quiz from './src/models/Quiz.js';

// Connect to MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://studdybuddy:Anshraj0001@cluster0.j1irlmw.mongodb.net/studdy-buddy?retryWrites=true&w=majority&appName=Cluster0';

// Quiz data from PDF
const quizData = [
  {
    lectureName: 'Engineering Fundamentals',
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
  {
    lectureName: 'Fundamentals of Electricity',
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
  {
    lectureName: 'Robotics Components',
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
  {
    lectureName: 'Circuit Connections',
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
];

async function main() {
  try {
    console.log('🚀 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');
    
    // Find the course
    console.log('\n🔍 Finding course: "Introduction to Robotics & AI"...');
    const course = await Course.findOne({ 
      title: { $regex: 'robotics', $options: 'i' } 
    });
    
    if (!course) {
      console.error('❌ Course not found!');
      const allCourses = await Course.find({}).select('title');
      console.log('Available courses:', allCourses.map(c => c.title));
      return;
    }
    
    console.log('✅ Found course:', course.title);
    
    // Find the module
    console.log('\n🔍 Finding module: "Introduction to Robotics"...');
    const module = await Module.findOne({
      courseId: course._id,
      title: { $regex: 'introduction.*robotics', $options: 'i' }
    });
    
    if (!module) {
      console.error('❌ Module not found!');
      const allModules = await Module.find({ courseId: course._id }).select('title');
      console.log('Available modules:', allModules.map(m => m.title));
      return;
    }
    
    console.log('✅ Found module:', module.title);
    
    // Find all modules to debug
    console.log('\n🔍 Checking all modules in this course...');
    const allModules = await Module.find({ courseId: course._id }).select('_id title');
    console.log('All modules:', allModules.map(m => `${m.title} (${m._id})`));
    
    // Find lectures from ALL modules
    console.log('\n🔍 Finding lectures from ALL modules...');
    const lectures = await Resource.find({
      courseId: course._id,
      type: 'video'
    }).select('_id title moduleId');
    
    console.log(`✅ Found ${lectures.length} lectures across all modules:`, lectures.map(l => l.title));
    
    // Create quizzes
    console.log('\n📝 Creating quizzes...\n');
    
    let successCount = 0;
    let failCount = 0;
    
    for (const quizInfo of quizData) {
      // Find matching lecture
      const lecture = lectures.find(l => {
        const lectureTitle = l.title.toLowerCase();
        const searchTerms = quizInfo.lectureName.toLowerCase();
        return lectureTitle.includes(searchTerms) || 
               searchTerms.split(' ').some(term => lectureTitle.includes(term));
      });
      
      if (!lecture) {
        console.log(`⚠️  Could not find lecture for: ${quizInfo.lectureName}`);
        failCount++;
        continue;
      }
      
      // Check if quiz already exists
      const existingQuiz = await Quiz.findOne({ lectureId: lecture._id });
      if (existingQuiz) {
        console.log(`⚠️  Quiz already exists for: ${lecture.title} - Skipping`);
        continue;
      }
      
      // Create quiz
      try {
        const quiz = await Quiz.create({
          title: quizInfo.title,
          description: quizInfo.description,
          lectureId: lecture._id,
          courseId: course._id,
          moduleId: module._id,
          questions: quizInfo.questions,
          passingScore: 70,
          maxAttempts: 3,
          timeLimit: 30,
          isActive: true
        });
        
        console.log(`✅ Created quiz for: ${lecture.title}`);
        successCount++;
      } catch (error) {
        console.error(`❌ Error creating quiz for ${lecture.title}:`, error.message);
        failCount++;
      }
    }
    
    console.log('\n' + '='.repeat(60));
    console.log('📊 SUMMARY');
    console.log('='.repeat(60));
    console.log(`✅ Successfully created: ${successCount} quizzes`);
    console.log(`❌ Failed/Skipped: ${failCount} quizzes`);
    console.log('='.repeat(60));
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\n👋 Disconnected from MongoDB');
  }
}

main();
