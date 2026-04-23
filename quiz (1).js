const express = require('express');
const router = express.Router();
const { readFile } = require('fs').promises;
const path = require('path');

router.get('/', async (req, res) => {
    let chosenWords = await getWords();

    res.render('quiz', {
        chosenWords,
        score: 0,
        total: 0,
        result: '',
        correctDef: '',
        showAnswer: false
    });
});

router.post('/', async (req, res) => {
    let score = parseInt(req.body.score) || 0;
    let total = parseInt(req.body.total) || 0;

    if (req.body.next) {
        let chosenWords = await getWords();

        res.render('quiz', {
            chosenWords,
            score,
            total,
            result: '',
            correctDef: '',
            showAnswer: false
        });
        return;
    }

    let userChoice = req.body.userChoice;
    let correctDef = req.body.correctDef;
    let chosenWords = JSON.parse(req.body.chosenWords);

    total++;

    let result = '';
    if (userChoice === correctDef) {
        score++;
        result = 'Correct!';
    } else {
        result = 'Incorrect!';
    }

    res.render('quiz', {
        chosenWords,
        score,
        total,
        result,
        correctDef,
        showAnswer: true
    });
});

async function getWords() {
    let randomPart = getRandomPart();
    let filePath = path.join(__dirname, '..', 'resources', 'allwords.txt');
    let allWords = await readFile(filePath, 'utf8');
    let wordArray = allWords.split('\n');
    shuffle(wordArray);

    let choices = [];

    while (choices.length < 5 && wordArray.length > 0) {
        let line = wordArray.pop().trim();
        let pieces = line.split('\t');

        if (pieces.length < 3) continue;

        let [word, part, def] = pieces;

        if (part === randomPart) {
            choices.push(`${word}\t${part}\t${def}`);
        }
    }

    return choices;
}

function getRandomPart() {
    let parts = ['noun', 'verb', 'adjective'];
    return parts[Math.floor(Math.random() * parts.length)];
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
}

module.exports = router;