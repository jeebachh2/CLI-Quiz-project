import fs from 'fs';
import readline from 'readline';
import chalk from 'chalk';


// load question 

const questions = JSON.parse(fs.readFileSync('question.json', 'utf-8'));

// cli setup

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// quiz logic

let score = 0;
let index = 0;

console.log(chalk.yellow.bold("wellcome to the quiz app!"));

function askQuestion() {
    if (index < questions.length) {
        const q = questions[index];
        console.log(chalk.blue(`\nQ${index + 1}: ${q.question}`));
        q.options.forEach((option, i) => {
            console.log(chalk.green(`${i + 1}, ${option}`));
        });
        rl.question(chalk.cyan('your answer (number): '), (answer) => {
            const userAnswer = parseInt(answer);
            if (userAnswer === q.answer) {
                console.log(chalk.green("correct"));
                score++;
            } else {
                console.log(chalk.red(`Wrong ! the correct answer was: ${q.answer}`));
            }
            index++;
            askQuestion();
        });
    } else {
        console.log(chalk.yellow.bold(`\nQuiz over! your final score is: ${score}/${questions.length}`));
         rl.close();
    }
   
}
askQuestion();
