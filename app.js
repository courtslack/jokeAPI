const path = require('path'); //file paths
const express = require('express'); // import express so we can use it
const app = express(); //created express and sores in app
const port = 3000; //useing port 3000
const root = path.join(__dirname, 'public'); //path to public folder


// middleware to parse JSON data from incoming requests (so the server can read req.body)
app.use(express.json());

// middleware to serve static files (HTML, JS, CSS) from the public folder so the browser can load the website
app.use(express.static('public'));

const myApiJokes = [
    { id: 1, joke: "Why did the apple stop in the middle of the road?", punchline: "Because it ran out of juice." },
    { id: 2, joke: "Why did the apple go to school?", punchline: "To become a smart apple." },
    { id: 3, joke: "What do you get when you cross an apple with a shellfish?", punchline: "A crab apple." },
    { id: 4, joke: "Why did the apple sit alone at lunch?", punchline: "Because it couldn’t find a core group." },
    { id: 5, joke: "Why did the apple join the gym?", punchline: "To get core strength." }
];

app.get('/api/v1/random-joke', (request, response) => {
    // generate a random index based on the length of the myApiJokes array
    const randomNumber = Math.floor(Math.random() * myApiJokes.length);

    // use the random index to get a joke from the array
    const randomJoke = myApiJokes[randomNumber];

    // send the selected joke back to the client(webpage) as JSON
    response.send(randomJoke);
});

// start server
app.listen(port, () => {
    console.log(`http://localhost:${port}`);
});