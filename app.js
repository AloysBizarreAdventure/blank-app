const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function askQuestions() {
  rl.question('Enter total number of questions: ', (totalStr) => {
    const total = parseInt(totalStr);
    if (isNaN(total) || total <= 0) {
      console.log('Please enter a valid positive number for total questions.');
      rl.close();
      return;
    }
    rl.question('Enter number of questions you answered: ', (answeredStr) => {
      const answered = parseInt(answeredStr);
      if (isNaN(answered) || answered < 0 || answered > total) {
        console.log('Please enter a valid number of answered questions (0 to total).');
        rl.close();
        return;
      }
      const percent = (answered / total) * 100;
      console.log(`Questions answered: ${answered}/${total}`);
      console.log(`Average: ${percent}%`);
      rl.close();
    });
  });
}

askQuestions();
function scorePercent(score, totalPossible){
}





































































