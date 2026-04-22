var inputPass = document.getElementById('inp-pass');
if (inputPass) {
    inputPass.style.display = 'block';
    inputPass.style.marginLeft = 'auto';
    inputPass.style.marginRight = 'auto';
}

function passChecker() {

    let input = document.getElementById('inp-pass').value;

    let num = /[0-9]/;
    let sc = /[!@#$%^&*(),.?":{}|<>]/;
    let day = /(monday|tuesday|wednesday|thursday|friday|saturday|sunday)/i;
    let up3 = /[A-Z]{3}/;
    let mems = /(tamira|akisha|jacob|maryel)/i;

    let score = 0;
    let message = "";

    if(input.length >= 5){
        score++;
    } else {
        message = "Password must contain atleast five(5) characters";
    }

    if(num.test(input)){
        score++;
    } else if(message === ""){
        message = "Password must contain a number";
    }

    if(sc.test(input)){
        score++;
    } else if(message === ""){
        message = "Password must contain a special character";
    }

    if(day.test(input)){
        score++;
    } else if(message === ""){
        message = "Password must contain a day of the week";
    }

    if(up3.test(input)){
        score++;
    } else if(message === ""){
        message = "Password must contain three(3) uppercase letters";
    }

    if(mems.test(input)){
        score++;
    } else if(message === ""){
        message = "Password must contain the name of a MAMAMOBLUE member";
    }

    localStorage.setItem("lastScore", score);

    if(score === 6){
        saveToLeaderboard(score);
        window.location.href = "congrats.html";
        return;
    }

    document.getElementById('output').innerText = message + " | Score: " + score + "/6";
}

function saveToLeaderboard(score){
    let username = localStorage.getItem("username") || "Player";

    let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];

    leaderboard.push({
        name: username,
        score: score
    });

    leaderboard.sort((a, b) => b.score - a.score);

    leaderboard = leaderboard.slice(0, 5);

    localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
}

function loadLeaderboard(){
    let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
    let board = document.getElementById("leaderboard");

    if (!board) return;

    board.innerHTML = "";

    leaderboard.forEach((player, index) => {
        let li = document.createElement("li");
        li.textContent = (index + 1) + ". " + player.name + " - " + player.score;
        board.appendChild(li);
    });
}

function saveUsername(){
    let username = document.forms["player-form"]["username"].value;
    localStorage.setItem("username", username);
}

function clearUsername(){
    localStorage.removeItem("username");
    document.getElementById("greetings").innerText = "";
}

function loadUsername(){
    let username = localStorage.getItem("username");
    if(username != null){
        document.getElementById("greetings").innerText = "Hello, " + username;
    }
}

function playAgain() {
    let ans = document.getElementById('play-again').value;
    let final = ans.trim().toLowerCase();

    if (final == "yes") {
        window.location.href = "home.html";
    } else if (final == "no") {
        alert("ok");
    } else {
        alert("yes or no only");
    }
}