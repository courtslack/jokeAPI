(async () => {
    // get the h2 element where the joke will be displayed
    const jokeText = document.querySelector('#joke');

    // get the h3 element where the punchline will be displayed
    const punchlineText = document.querySelector('#punchline');

    // get the button so we can listen for clicks
    const button = document.querySelector('#get-joke');

    // when the button is clicked, run this async function
    button.addEventListener('click', async () => {

        // send a request to the Express route to get a random joke
        const result = await fetch('/api/v1/random-joke');

        // convert the response to JSON and extract joke + punchline
        const { joke, punchline } = await result.json();

        // display the joke in the h2
        jokeText.textContent = joke;

        // display the punchline in the h3
        punchlineText.textContent = punchline;
    });
})();