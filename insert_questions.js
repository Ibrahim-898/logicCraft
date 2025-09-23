const connectToMongoDb = require("./config/db");
const Question = require("./models/Questions");
const  mongoose  = require("mongoose");


const questions = [
  // Number Theory (1-20)
  { questionText: "What is the remainder when 7^2 is divided by 5?", options: ["1","2","3","4"], correctAnswer: "4", topic: "Number Theory" },
  { questionText: "What is the greatest common divisor of 18 and 24?", options: ["2","6","12","18"], correctAnswer: "6", topic: "Number Theory" },
  { questionText: "What is the smallest prime number greater than 50?", options: ["51","53","57","59"], correctAnswer: "53", topic: "Number Theory" },
  { questionText: "Find the remainder when 123 is divided by 7.", options: ["4","5","6","3"], correctAnswer: "4", topic: "Number Theory" },
  { questionText: "Which number is divisible by both 2 and 3?", options: ["5","6","7","9"], correctAnswer: "6", topic: "Number Theory" },
  { questionText: "Find the LCM of 4 and 6.", options: ["12","10","8","6"], correctAnswer: "12", topic: "Number Theory" },
  { questionText: "Find the GCD of 45 and 75.", options: ["5","15","25","35"], correctAnswer: "15", topic: "Number Theory" },
  { questionText: "7 is which type of number?", options: ["Composite","Prime","Even","Odd"], correctAnswer: "Prime", topic: "Number Theory" },
  { questionText: "What is 2^5?", options: ["32","16","64","8"], correctAnswer: "32", topic: "Number Theory" },
  { questionText: "What is the sum of first 5 prime numbers?", options: ["28","26","30","32"], correctAnswer: "28", topic: "Number Theory" },
  { questionText: "What is the remainder when 50 is divided by 9?", options: ["4","5","6","7"], correctAnswer: "5", topic: "Number Theory" },
  { questionText: "Is 101 a prime number?", options: ["Yes","No","Maybe","Cannot tell"], correctAnswer: "Yes", topic: "Number Theory" },
  { questionText: "Find the remainder when 1234 is divided by 11.", options: ["2","3","4","5"], correctAnswer: "2", topic: "Number Theory" },
  { questionText: "The number 0 is divisible by?", options: ["1 only","All numbers","None","Prime numbers"], correctAnswer: "All numbers", topic: "Number Theory" },
  { questionText: "Find the sum of digits of 123.", options: ["6","5","7","8"], correctAnswer: "6", topic: "Number Theory" },
  { questionText: "7^0 equals?", options: ["0","1","7","None"], correctAnswer: "1", topic: "Number Theory" },
  { questionText: "Check if 15 is divisible by 3.", options: ["Yes","No","Cannot tell","Maybe"], correctAnswer: "Yes", topic: "Number Theory" },
  { questionText: "Find the smallest even prime number.", options: ["0","2","4","6"], correctAnswer: "2", topic: "Number Theory" },
  { questionText: "LCM of 5 and 10 is?", options: ["10","5","15","20"], correctAnswer: "10", topic: "Number Theory" },
  { questionText: "GCD of 18, 24, 30?", options: ["6","12","18","24"], correctAnswer: "6", topic: "Number Theory" },

  // Geometry (21-40)
  { questionText: "What is the area of a triangle with base 10 and height 5?", options: ["25","50","15","30"], correctAnswer: "25", topic: "Geometry" },
  { questionText: "A rectangle has length 8 and width 3. What is its area?", options: ["24","11","22","16"], correctAnswer: "24", topic: "Geometry" },
  { questionText: "Area of square with side 5?", options: ["25","10","20","15"], correctAnswer: "25", topic: "Geometry" },
  { questionText: "Perimeter of rectangle 7x4?", options: ["22","11","28","18"], correctAnswer: "22", topic: "Geometry" },
  { questionText: "Area of circle with radius 7 (π=22/7)?", options: ["154","49","44","77"], correctAnswer: "154", topic: "Geometry" },
  { questionText: "Diagonal of square with side 5?", options: ["5√2","5√3","10","25"], correctAnswer: "5√2", topic: "Geometry" },
  { questionText: "Perimeter of square side 8?", options: ["32","16","24","40"], correctAnswer: "32", topic: "Geometry" },
  { questionText: "Volume of cube with side 4?", options: ["64","16","32","48"], correctAnswer: "64", topic: "Geometry" },
  { questionText: "Area of triangle base 6, height 8?", options: ["24","48","14","12"], correctAnswer: "24", topic: "Geometry" },
  { questionText: "Circumference of circle radius 7 (π=22/7)?", options: ["44","21","14","28"], correctAnswer: "44", topic: "Geometry" },
  { questionText: "Area of rectangle length 5, width 12?", options: ["60","17","50","48"], correctAnswer: "60", topic: "Geometry" },
  { questionText: "Volume of cuboid 2x3x4?", options: ["24","9","18","12"], correctAnswer: "24", topic: "Geometry" },
  { questionText: "Perimeter of equilateral triangle side 9?", options: ["27","18","9","36"], correctAnswer: "27", topic: "Geometry" },
  { questionText: "Diagonal of rectangle 3x4?", options: ["5","7","6","8"], correctAnswer: "5", topic: "Geometry" },
  { questionText: "Area of circle radius 14 (π=22/7)?", options: ["616","154","88","112"], correctAnswer: "616", topic: "Geometry" },
  { questionText: "Surface area of cube side 5?", options: ["150","25","125","100"], correctAnswer: "150", topic: "Geometry" },
  { questionText: "Volume of cylinder radius 3, height 7 (π=3.14)?", options: ["197.82","65.94","88.92","150"], correctAnswer: "197.82", topic: "Geometry" },
  { questionText: "Area of parallelogram base 8, height 5?", options: ["40","20","13","45"], correctAnswer: "40", topic: "Geometry" },
  { questionText: "Area of trapezium bases 6 & 4, height 5?", options: ["25","20","15","30"], correctAnswer: "25", topic: "Geometry" },
  { questionText: "Perimeter of rectangle 6x9?", options: ["30","32","28","24"], correctAnswer: "30", topic: "Geometry" },

  // Algebra (41-60)
  { questionText: "Solve for x: 2x + 3 = 7", options: ["1","2","3","4"], correctAnswer: "2", topic: "Algebra" },
  { questionText: "Solve x^2 - 9 = 0", options: ["3","-3","±3","0"], correctAnswer: "±3", topic: "Algebra" },
  { questionText: "Solve 3x - 5 = 7", options: ["2","4","3","5"], correctAnswer: "4", topic: "Algebra" },
  { questionText: "x + 7 = 10", options: ["2","3","4","5"], correctAnswer: "3", topic: "Algebra" },
  { questionText: "2x - 4 = 10", options: ["6","8","7","5"], correctAnswer: "7", topic: "Algebra" },
  { questionText: "Solve 5x + 3 = 18", options: ["3","4","5","2"], correctAnswer: "3", topic: "Algebra" },
  { questionText: "x^2 - 16 = 0", options: ["4","-4","±4","8"], correctAnswer: "±4", topic: "Algebra" },
  { questionText: "3x + 5 = 14", options: ["3","2","4","5"], correctAnswer: "3", topic: "Algebra" },
  { questionText: "2x - 9 = 1", options: ["5","6","7","4"], correctAnswer: "5", topic: "Algebra" },
  { questionText: "x/2 + 3 = 7", options: ["6","8","4","5"], correctAnswer: "8", topic: "Algebra" },
  { questionText: "4x - 8 = 12", options: ["5","6","4","8"], correctAnswer: "5", topic: "Algebra" },
  { questionText: "5x + 2 = 17", options: ["3","2","4","5"], correctAnswer: "3", topic: "Algebra" },
  { questionText: "x^2 - 25 = 0", options: ["5","-5","±5","0"], correctAnswer: "±5", topic: "Algebra" },
  { questionText: "2x + 7 = 13", options: ["3","2","4","5"], correctAnswer: "3", topic: "Algebra" },
  { questionText: "3x - 4 = 11", options: ["4","5","3","6"], correctAnswer: "5", topic: "Algebra" },
  { questionText: "x/3 + 5 = 8", options: ["9","6","3","12"], correctAnswer: "9", topic: "Algebra" },
  { questionText: "Solve 2x^2 - 18 = 0", options: ["3","-3","±3","4"], correctAnswer: "±3", topic: "Algebra" },
  { questionText: "5x - 10 = 15", options: ["4","5","6","7"], correctAnswer: "5", topic: "Algebra" },
  { questionText: "x^2 - 49 = 0", options: ["7","-7","±7","14"], correctAnswer: "±7", topic: "Algebra" },
  { questionText: "Solve 4x + 5 = 21", options: ["4","5","6","3"], correctAnswer: "4", topic: "Algebra" },

  // Combinatorics (61-80)
  { questionText: "How many ways can you arrange 3 letters A, B, C?", options: ["3","6","9","12"], correctAnswer: "6", topic: "Combinatorics" },
  { questionText: "Choose 2 items from 5. How many ways?", options: ["10","5","20","15"], correctAnswer: "10", topic: "Combinatorics" },
  { questionText: "How many ways to arrange 4 books?", options: ["12","24","16","20"], correctAnswer: "24", topic: "Combinatorics" },
  { questionText: "Number of ways to choose 3 from 6?", options: ["18","20","20","15"], correctAnswer: "20", topic: "Combinatorics" },
  { questionText: "Permutations of 5 distinct numbers?", options: ["120","60","100","150"], correctAnswer: "120", topic: "Combinatorics" },
  { questionText: "Combinations of 4 out of 8?", options: ["70","40","56","35"], correctAnswer: "70", topic: "Combinatorics" },
  { questionText: "Ways to arrange 5 letters?", options: ["120","100","60","24"], correctAnswer: "120", topic: "Combinatorics" },
  { questionText: "Choose 3 from 7?", options: ["35","30","21","28"], correctAnswer: "35", topic: "Combinatorics" },
  { questionText: "Permutations of 6 items?", options: ["720","600","360","120"], correctAnswer: "720", topic: "Combinatorics" },
  { questionText: "Ways to choose 2 from 8?", options: ["28","30","20","35"], correctAnswer: "28", topic: "Combinatorics" },
  { questionText: "Arrange 3 people in a row?", options: ["3","6","9","12"], correctAnswer: "6", topic: "Combinatorics" },
  { questionText: "Number of 4-letter words from A,B,C,D?", options: ["24","16","12","20"], correctAnswer: "24", topic: "Combinatorics" },
  { questionText: "Ways to choose 5 from 10?", options: ["252","210","200","180"], correctAnswer: "252", topic: "Combinatorics" },
  { questionText: "Permutations of 4 distinct numbers?", options: ["24","12","16","20"], correctAnswer: "24", topic: "Combinatorics" },
  { questionText: "Choose 3 from 5?", options: ["10","5","15","20"], correctAnswer: "10", topic: "Combinatorics" },
  { questionText: "Ways to arrange ABCDE?", options: ["120","100","60","80"], correctAnswer: "120", topic: "Combinatorics" },
  { questionText: "Number of 3-digit numbers from 1-5?", options: ["60","40","50","30"], correctAnswer: "60", topic: "Combinatorics" },
  { questionText: "Permutations of 5 items?", options: ["120","100","60","150"], correctAnswer: "120", topic: "Combinatorics" },
  { questionText: "Ways to choose 4 from 6?", options: ["15","10","20","12"], correctAnswer: "15", topic: "Combinatorics" },
  { questionText: "Arrange 4 letters in a row?", options: ["24","16","12","20"], correctAnswer: "24", topic: "Combinatorics" },

  // Probability (81-100)
  { questionText: "Probability of getting heads in a coin toss?", options: ["1/2","1/3","1/4","1/6"], correctAnswer: "1/2", topic: "Probability" },
  { questionText: "Probability of rolling a 4 on a dice?", options: ["1/6","1/4","1/3","1/2"], correctAnswer: "1/6", topic: "Probability" },
  { questionText: "Probability of drawing red from red+blue ball?", options: ["1/2","1/3","1/4","1/6"], correctAnswer: "1/2", topic: "Probability" },
  { questionText: "Probability of even number on dice?", options: ["1/2","1/3","1/4","1/6"], correctAnswer: "1/2", topic: "Probability" },
  { questionText: "Probability of prime on dice?", options: ["1/2","1/3","1/4","1/6"], correctAnswer: "1/2", topic: "Probability" },
  { questionText: "Probability of getting tail in coin?", options: ["1/2","1/3","1/4","1/6"], correctAnswer: "1/2", topic: "Probability" },
  { questionText: "Probability of rolling odd number?", options: ["1/2","1/3","1/4","1/6"], correctAnswer: "1/2", topic: "Probability" },
  { questionText: "Probability of rolling number >4 on dice?", options: ["1/3","1/2","1/4","1/6"], correctAnswer: "1/3", topic: "Probability" },
  { questionText: "Probability of getting 2 on dice?", options: ["1/6","1/4","1/3","1/2"], correctAnswer: "1/6", topic: "Probability" },
  { questionText: "Probability of choosing red from 3 red, 2 blue?", options: ["3/5","2/5","1/2","1/3"], correctAnswer: "3/5", topic: "Probability" },
  { questionText: "Probability of not getting 6 on dice?", options: ["5/6","1/6","1/2","2/3"], correctAnswer: "5/6", topic: "Probability" },
  { questionText: "Probability of even number <5 on dice?", options: ["1/3","1/2","1/4","1/6"], correctAnswer: "1/3", topic: "Probability" },
  { questionText: "Probability of heads twice in 2 tosses?", options: ["1/4","1/2","1/3","1/6"], correctAnswer: "1/4", topic: "Probability" },
  { questionText: "Probability of drawing ace from 52 cards?", options: ["1/13","1/12","1/14","1/16"], correctAnswer: "1/13", topic: "Probability" },
  { questionText: "Probability of not drawing king from 52 cards?", options: ["48/52","1/13","12/52","13/52"], correctAnswer: "48/52", topic: "Probability" },
  { questionText: "Probability of choosing blue from 2 blue, 3 red?", options: ["2/5","3/5","1/2","1/3"], correctAnswer: "2/5", topic: "Probability" },
  { questionText: "Probability of sum 7 in 2 dice?", options: ["1/6","1/12","1/8","1/9"], correctAnswer: "1/6", topic: "Probability" },
  { questionText: "Probability of sum 2 in 2 dice?", options: ["1/36","1/12","1/6","1/18"], correctAnswer: "1/36", topic: "Probability" },
  { questionText: "Probability of drawing red or black card?", options: ["1","1/2","1/3","2/3"], correctAnswer: "1", topic: "Probability" },
  { questionText: "Probability of choosing odd number from 1-10?", options: ["1/2","1/3","1/4","1/5"], correctAnswer: "1/2", topic: "Probability" },
  { questionText: "Probability of prime number from 1-10?", options: ["4/10","3/10","5/10","2/10"], correctAnswer: "4/10", topic: "Probability" }
];

connectToMongoDb();
Question.insertMany(questions)
  .then(() => {
    console.log("100 Math questions added to LogicCraft!");
    mongoose.connection.close();
  })
  .catch(err => console.log(err));
