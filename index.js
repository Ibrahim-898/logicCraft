const express = require('express');
const app = express();
const port = 8000;
const bodyParser = require('body-parser');
const Question = require('./models/Questions');

// Middleware to parse JSON bodies
app.use(bodyParser.json()); 
app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.use(express.static('public'));
const Path = require('path');
app.use(express.static(Path.join(__dirname, 'public')));
const cookieParser = require('cookie-parser');
app.use(cookieParser());
const Jwt = require('jsonwebtoken');
const usermodel = require('./models/user');
const bcrypt = require('bcrypt'); 
const user = require('./models/user');
const { default: mongoose } = require('mongoose');
const connectToMongoDb = require('./config/db');
require('dotenv').config();


connectToMongoDb();

app.get('/', (req, res) => {
  res.sendFile(Path.join(__dirname,'views/landingpage.html'));
});
app.get('/login', (req, res) => {
  res.sendFile(Path.join(__dirname,'views/login.html'));
});
app.get('/Homepage', (req, res) => {  
  res.sendFile(Path.join(__dirname,'views/Homepage.html'));  

});
app.get('/exams', (req, res) => {
  res.sendFile(Path.join(__dirname,'views/exams.html'));
});

app.get('/signup', (req, res) => {
  res.sendFile(Path.join(__dirname,'views/Signup.html'));
});



app.get('/questions', async (req, res) => {
  try {
    const topics = ["Number Theory", "Geometry", "Algebra", "Combinatorics", "Probability"];
    let selectedQuestions = [];

    // Pick 1 question per topic
    for (const topic of topics) {
      const q = await Question.aggregate([
        { $match: { topic } },
        { $sample: { size: 1 } }
      ]);
      if (q.length) selectedQuestions.push(q[0]);
    }

    // Fill remaining to make total 10 questions
    const remaining = 10 - selectedQuestions.length;
    if (remaining > 0) {
      const extraQuestions = await Question.aggregate([
        { $match: { _id: { $nin: selectedQuestions.map(q => q._id) } } },
        { $sample: { size: remaining } }
      ]);
      selectedQuestions = selectedQuestions.concat(extraQuestions);
    }

    res.json(selectedQuestions);
  } catch (err) {
    console.error("Error fetching questions:", err);
    res.status(500).json({ error: "Failed to fetch questions" });
  }
});

app.post('/submit', async (req, res) => {
  try {
    const { answers } = req.body; // { questionId: selectedOption, ... }
    
    // Fetch all questions that were submitted
    const questionIds = Object.keys(answers);
    const questions = await Question.find({ _id: { $in: questionIds } });

    let score = 0;
    questions.forEach(q => {
      if (answers[q._id] === q.correctAnswer) {
        score += 1; // 1 point per correct answer
      }
    });

    res.json({ score, total: questionIds.length });
  } catch (err) {
    console.error("Error submitting exam:", err);
    res.status(500).json({ error: "Failed to submit exam" });
  }
});



 app.post('/signup', async (req, res) => {
  try {
     

    const { name, email, password, confirm_password } = req.body;

    if (password !== confirm_password) {
      return res.status(400).send("Passwords do not match");
    }

    let existingUser = await usermodel.findOne({ email });
    if (existingUser) {
      return res.status(400).send("Email already registered. Please login.");
    }

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    let createdUser = await usermodel.create({
      name: name,   // 👈 or just "name"
      email: email,
      password: hash
    });

    let token = Jwt.sign({ email: createdUser.email }, "shhhhhhh");
    res.cookie("token", token);

    res.redirect('/login?message=Account created successfully, please log in');
  } catch (e) {
    console.error("Error creating user:", e.message);
    res.status(500).send("Internal Server Error");
  }
});



app.post('/login',async  (req, res) => {
  

  let user = await usermodel.findOne({email : req.body.email});
  if(!user) return res.send("Email or passowd is Wrong");
  bcrypt.compare(req.body.password,user.password,function(err,result){
      if(result) {
          console.log(user.email);
          console.log(user.username);
          let token = Jwt.sign({email :user.email},"shhhhhhh");
          res.cookie("token",token);
          res.redirect('/Homepage');
      }
      else   res.send("Email or passowd is Wrong");
  })


});



app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});






