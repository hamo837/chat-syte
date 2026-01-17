// إعداد Firebase
const firebaseConfig = {
    apiKey: "API_KEY",
    authDomain: "PROJECT.firebaseapp.com",
    databaseURL: "https://PROJECT.firebaseio.com",
    projectId: "PROJECT",
    storageBucket: "PROJECT.appspot.com",
};

firebase.initializeApp(firebaseConfig);

const db = firebase.database();
const storage = firebase.storage();

function sendMessage() {
    const user = document.getElementById("username").value;
    const msg = document.getElementById("message").value;
    const file = document.getElementById("file").files[0];

    if (!user) return alert("اكتب اسمك");

    if (file) {
        const ref = storage.ref("files/" + file.name);
        ref.put(file).then(() => {
            ref.getDownloadURL().then(url => {
                saveMessage(user, url, file.type);
            });
        });
    } else {
        saveMessage(user, msg, "text");
    }

    document.getElementById("message").value = "";
    document.getElementById("file").value = "";
}

function saveMessage(user, content, type) {
    db.ref("messages").push({
        user,
        content,
        type,
        time: Date.now()
    });
}

db.ref("messages").on("child_added", snapshot => {
    const data = snapshot.val();
    const div = document.createElement("div");
    div.className = "message";

    if (data.type.startsWith("image")) {
        div.innerHTML = `<b>${data.user}</b><br><img src="${data.content}" width="150">`;
    } else if (data.type.startsWith("video")) {
        div.innerHTML = `<b>${data.user}</b><br>
        <video src="${data.content}" controls width="200"></video>`;
    } else {
        div.innerHTML = `<b>${data.user}:</b> ${data.content}`;
    }

    document.getElementById("messages").appendChild(div);
});
