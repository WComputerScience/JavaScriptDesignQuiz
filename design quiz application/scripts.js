/*
Create an object.
 */

let clicked_times = -1;
let yourScore = 0;
let topScore = 0;


class QuizItem {
    question = "null";
    correct_answer = "none";
    wrong_answer_1 = "none";
    wrong_answer_2 = "none";
    answersArray = [];
    returnItem;

    constructor(question, correct, wrong1, wrong2) {
        this.correct_answer = correct;
        this.wrong_answer_1 = wrong1;
        this.wrong_answer_2 = wrong2;
        this.question = question;
        this.answersArray.push(this.correct_answer);
        this.answersArray.push(this.wrong_answer_1);
        this.answersArray.push(this.wrong_answer_2);

    }

    get_correct_answer() {
        return this.correct_answer;
    }

    match_answer(answer) {
        this.returnItem = "";
        for (let i = 0; i < this.answersArray.length; i++) {
            if (this.answersArray[i] === answer) {
                this.returnItem = this.answersArray[i];
            }
        }
        return this.returnItem;
    }

    getQuestion() {
        return this.question;
    }

    getAnswersArray() {
        return this.answersArray;
    }
}


//Initialize an array of QuizItems.
const quizItems = [];

//Make new quiz items and then add them.
let q1 = new QuizItem("Which of these is an element of typography?", "Typeface", "Style Guide", "Brainstorming");
let q2 = new QuizItem("What is an element of a typeface?", "Ascender", "Design Production", "Letterpress");
let q3 = new QuizItem("Which of these is a color theory color scheme?", "Split Complimentary", "Kerning", "Line Height");
let q4 = new QuizItem("Which of these is a type of logo?", "Lettermark", "Split Complimentary", "Layout");
let q5 = new QuizItem("Which of these is a type grid?", "Baseline", "Scaled", "Varied");
let q6 = new QuizItem("What did the Gutenberg Press use?", "Movable Type", "Time New Roman", "Painting");
let q7 = new QuizItem("What is an element of the Gestalt Principle?", "Similarity", "Increased", "Structure");

quizItems.push(q1);
quizItems.push(q2);
quizItems.push(q3);
quizItems.push(q4);
quizItems.push(q5);
quizItems.push(q6);

let questionPosition = 1;

//Starts the quiz.
function startQuiz() {
    $("#q1").show();
    $("#q2").show();
    $("#q3").show();
    $("#grade").hide();
    $("#progress").show();
    let progressBarElement = document.getElementById("progress");
    progressBarElement.innerText = "Question " + (questionPosition) + " of " + quizItems.length;
    $("#startQuizButton").hide();
    let arrayItemsRetrieved = quizItems[0].getAnswersArray();
    clicked_times = clicked_times + 1;

    document.getElementById("question").innerText = quizItems[0].getQuestion();
    //Shuffle the array.
    arrayItemsRetrieved.sort(() => Math.random() - 0.5);

    for (let i = 0; i < arrayItemsRetrieved.length; i++) {
        if (i === 0) {
            let question = document.getElementById("q1");
            question.innerText = arrayItemsRetrieved[i];
        } else if (i === 1) {
            let question = document.getElementById("q2");
            question.innerText = arrayItemsRetrieved[i];
        } else if (i === 2) {
            let question = document.getElementById("q3");
            question.innerText = arrayItemsRetrieved[i];
        }
    }
}

//Starts the quiz.
function nextQuiz() {

    $("#q1").prop("disabled", false);
    $("#q2").prop("disabled", false);
    $("#q3").prop("disabled", false);
    $("#colorIndicator").hide();
    $("#correct").hide();
    $("#yours").hide();
    //Need to check that clicked items is less than the array.  Otherwise, show the completion screen.
    clicked_times = clicked_times + 1;
    if (clicked_times < quizItems.length) {
        questionPosition = questionPosition + 1;
        let progressBarElement = document.getElementById("progress");
        progressBarElement.innerText = "Question " + (questionPosition) + " of " + quizItems.length;
        let content = quizItems[clicked_times];
        document.getElementById("question").innerText = content.getQuestion();
        //Shuffle the array.
        let content_array = content.getAnswersArray();
        content_array.sort(() => Math.random() - 0.5);

        for (let i = 0; i < content_array.length; i++) {
            if (i === 0) {
                let question = document.getElementById("q1");
                question.innerText = content_array[i];
            } else if (i === 1) {
                let question = document.getElementById("q2");
                question.innerText = content_array[i];
            } else if (i === 2) {
                let question = document.getElementById("q3");
                question.innerText = content_array[i];
            }

        }

    }
    else {
        $("#q1").hide();
        $("#q2").hide();
        $("#q3").hide();
        $("#tryAgain").show();
        $("#grade").show();
        $("#showCompletionScreen").show();
        //Show the completion screen.
        const showCompletion = document.getElementById("showCompletionScreen");
        showCompletion.innerText = "You've completed the quiz!";
        const y_s = document.getElementById("youScore");
        const t_s = document.getElementById("topScore");
        const g_s = document.getElementById("grade");
        //alert("YOur score is now!: " + yourScore);
        if(yourScore > topScore) {
            topScore = yourScore;
            //alert("TOP SCORE IS NOW!: " + topScore);
        }

        if(yourScore > (quizItems.length / 2)) {
            $("#congratulations").show();
        }
        y_s.innerHTML = "Your score: " + yourScore + " out of " + quizItems.length;
        t_s.innerHTML = "Top score: "  + topScore + " out of " + quizItems.length;
        let percentageNum = ((yourScore / quizItems.length) * 100);
        let percentVal = percentageNum.toFixed(2);
        g_s.innerHTML = "Score: " + percentVal + "%";
        $("#tryAgain").show();
        $("#youScore").show();
        $("#topScore").show();
        const tryAgainR = document.getElementById("tryAgain");
        tryAgainR.innerText = "Try Again";
    }
    $("#nextQuizButton").hide();

}

function checkScore(buttonItem) {
    $("#q1").prop("disabled", true);
    $("#q2").prop("disabled",true);
    $("#q3").prop("disabled", true);
    $("#nextQuizButton").show();
    let buttonAnswer = buttonItem.innerText;
    //Check if the button's answer is === the correct answer.
    let correctAnswer = quizItems[clicked_times].get_correct_answer();
    if(buttonAnswer === correctAnswer) {
        //increment the correct answers.
        yourScore = yourScore + 1;
    }

    $("#correct").show();
    $("#yours").show();

    const correctElement = document.getElementById("correct");
    const yourElement = document.getElementById("yours");
    correctElement.innerHTML = "The correct answer: " + quizItems[clicked_times].get_correct_answer();
    yourElement.innerHTML = "Your answer: " + buttonAnswer;

    if (buttonAnswer === quizItems[clicked_times].get_correct_answer()) {
        $("#colorIndicator").show();
        $("#colorIndicator").css({
            'border-style': 'solid',
            'border-width' : '3px',
            'border-color' : '#748F6A',
            'color': 'black',
            'padding' : '3%',
            'border-radius' : '5px',
            'background-color': '#A5FF82'
        });
    }

    else {
        $("#colorIndicator").show();
        $("#colorIndicator").css({
            'border-style': 'solid',
            'border-width' : '3px',
            'border-color' : '#804658 ',
            'padding' : '3%',
            'color': '#FFFFFF',
            'border-radius' : '5px',
            'background-color': '#FF0D57'
        });
    }

    $("#nextQuizButton").show();
    //Test if the answer is correct or not.
    //The access index is the number of times that it has been clicked.

}

function tryAgain() {
    questionPosition = 1;
    const showCompletion = document.getElementById("showCompletionScreen");
    $("#showCompletionScreen").hide();
    $("#youScore").hide();
    $("#topScore").hide();
    $("#correct").hide();
    $("#yours").hide();
    $("#tryAgain").hide();
    $("#grade").hide();
    $("#colorIndicator").hide();
    $("#congratulations").hide();
    clicked_times = -1;
    yourScore = 0;

    startQuiz();

}


$(document).ready(function () {
    $("#q1").hide();
    $("#q2").hide();
    $("#q3").hide();
    $("#colorIndicator").hide();
    $("#progress").hide();
    $("#nextQuizButton").hide();
    $("#tryAgain").hide();
    $("#congratulations").hide();
});


