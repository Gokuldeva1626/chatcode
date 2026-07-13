
import { initializeApp } from
    "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
    getDatabase,
    ref,
    push,
    set,
    onChildAdded
}
    from
    "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {

    apiKey: "AIzaSyAx3HPZ-ZbDxVvBP9ojuiYWHM5MvogGS6g",
    authDomain: "chatcoder-35fd5.firebaseapp.com",
    projectId: "chatcoder-35fd5",
    storageBucket: "chatcoder-35fd5.firebasestorage.app",
    messagingSenderId: "251104499331",
    appId: "1:251104499331:web:1d9187c239677ec940adb6",
    measurementId: "G-9PCY40WDDR",
    databaseURL: "https://chatcoder-35fd5-default-rtdb.firebaseio.com/"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);


let currentRoom = "";

window.create = function () {

    currentRoom = Math.floor(100000 + Math.random() * 900000).toString();

    set(
        ref(db, "rooms/" + currentRoom),
        { created: true }
    );

    document.getElementById("roomInfo").innerText = "Room Code: " + currentRoom;
    loadMessages();
}

window.joinRoom = function () {

    currentRoom = document.getElementById("roomCode").value;

    document.getElementById("roomInfo").innerText = "Joined: " + currentRoom
    loadMessages();
}

window.send = function () {
    let text = document.getElementById("message").value
    if (text === "") return;

    const username = document.getElementById("username").value

    push(ref(db, "rooms/" + currentRoom + "/messages"),
        {
            sender: username,
            text: text,
            time: Date.now()
        }
    );

    document.getElementById("message").value = ""
}

function loadMessages() {

    document.getElementById("chatBox").innerHTML = ""

    const messagesRef = ref(db, "rooms/" + currentRoom + "/messages")

    onChildAdded(messagesRef, (snapshot) => {

        const data = snapshot.val()

        const currentUser = document.getElementById("username").value;

        const div = document.createElement("div");

        if (data.sender === currentUser) {
            div.className = "msg right"
        }
        else {
            div.className = "msg left"
        }

        div.innerHTML = `
            <div class="sender">${data.sender}</div>
            <div>${data.text}</div>`

        document.getElementById("chatBox").appendChild(div)
    }
    )

}
window.toggleEmoji = function () {

    const box = document.getElementById("emojiBox");

    if (box.style.display === "none") {
        box.style.display = "block";
    }
    else {
        box.style.display = "none";
    }
}

window.addEmoji = function (emoji) {

    const input = document.getElementById("message");

    input.value += emoji;

    input.focus();
}