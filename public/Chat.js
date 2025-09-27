(function () {

    const community = document.querySelector(".community");
    const socket = io();

    let uname;

    community.querySelector(".join_screen #join_user").addEventListener("click", function () {
        let username = community.querySelector(".join_screen #username").value;
        if (username.length == 0) {
            return;
        }
        socket.emit("newuser", username);
        uname = username;
        community.querySelector(".join_screen").classList.remove("active");
        community.querySelector(".chat_screen").classList.add("active");
    });


    community.querySelector(".chat_screen #send_message").addEventListener("click", function () {
        let message = community.querySelector(".chat_screen #message_input").value;
        if (message.length == 0) {
            return;
        }
        renderMessage("my", {
            username: uname,
            text: message
        });
        socket.emit("chat", {
            username: uname,
            text: message
        });
        community.querySelector(".chat_screen #message_input").value = "";
    });

    community.querySelector(".chat_screen #message_input").addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
            community.querySelector(".chat_screen #send_message").click();
        }
    });


    community.querySelector(".chat_screen #exit_chat").addEventListener("click", function () {
        socket.emit("exituser", uname);
        window.location.href = window.location.href;
    });

    socket.on("update", function (update) {
        renderMessage("update", update);
    });

    socket.on("chat", function (message) {
        renderMessage("other", message);
    });

    function renderMessage(type, message) {
        let messageContainer = community.querySelector(".chat_screen .messages");
        if (type == "my") {
            let el = document.createElement("div");
            el.setAttribute("class", "message my_message");
            el.innerHTML = `
            <div>
                <div class="name">You</div>
                <div class="text">${message.text}</div>
            </div>
            `;
            messageContainer.appendChild(el);
        } else if (type == "other") {
            let el = document.createElement("div");
            el.setAttribute("class", "message other_message");
            el.innerHTML = `
            <div>
                <div class="name">${message.username}</div>
                <div class="text">${message.text}</div>
            </div>
            `;
            messageContainer.appendChild(el);

        } else if (type == "update") {
            let el = document.createElement("div");
            el.setAttribute("class", "update");
            el.innerText = message;
            messageContainer.appendChild(el);
        }
        messageContainer.scrollTop = messageContainer.scrollHeight - messageContainer.clientHeight;
    }

})();