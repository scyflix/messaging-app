const backBtn = document
  .querySelector(".backBtn")
  .addEventListener("click", () => {
    window.location.reload();
  });

const personSwitch = document.getElementById("personSwitch");
personSwitch.addEventListener("click", () => {
  const p1 = document.getElementById("p1");
  p1.classList.toggle("hide");

  const p2 = document.getElementById("p2");

  if (p1.classList.contains("hide")) {
    p2.classList.add("show");
    document.getElementById("profileImg").src = "image.png";
    document.getElementById("userName").textContent = "Second user";
  } else {
    p2.classList.remove("show");
    document.getElementById("profileImg").src =
      "https://scyflix.github.io/social-links-profile-main/myProfile.png";
    document.getElementById("userName").textContent = "Abdulroqib";
  }
});

function p1() {
  const sendMessageBtn = document.getElementById("p1SendMessage");
  const messageContainer = document.querySelector(".messages");

  let messagesaver = localStorage.getItem("messages")
    ? JSON.parse(localStorage.getItem("messages"))
    : [];
  messagesaver.forEach((text) => {
    const message = document.createElement("div");
    message.classList.add("p1TextMessage");
    message.innerText = text;
    messageContainer.appendChild(message);
  });

  sendMessageBtn.addEventListener("click", () => {
    const inputEl = document.getElementById("p1MessageText");
    const messageInput = inputEl.value.trim();
    if (!messageInput) {
      document.querySelector(".errorPopup").classList.add("show");
      setTimeout(() => {
        document.querySelector(".errorPopup").classList.remove("show");
      }, 5000);
      return;
    }

    const message = document.createElement("div");
    message.classList.add("p1TextMessage");
    message.innerText = `${messageInput}`;

    messagesaver.push(messageInput);
    localStorage.setItem("messages", JSON.stringify(messagesaver));

    messageContainer.appendChild(message);

    inputEl.value = "";
  });
}
p1();

function p2() {
  const sendMessageBtn = document.getElementById("p2SendMessage");
  const messageContainer = document.querySelector(".messages");

  let p2Messagesaver = localStorage.getItem("p2Messages")
    ? JSON.parse(localStorage.getItem("p2Messages"))
    : [];
  p2Messagesaver.forEach((p2Text) => {
    const message = document.createElement("div");
    message.classList.add("p2TextMessage");
    message.innerText = p2Text;
    messageContainer.appendChild(message);
  });

  sendMessageBtn.addEventListener("click", () => {
    const inputEl = document.getElementById("p2MessageText");
    const messageInput = inputEl.value.trim();
    if (!messageInput) {
      document.querySelector(".errorPopup").classList.add("show");
      setTimeout(() => {
        document.querySelector(".errorPopup").classList.remove("show");
      }, 5000);
      return;
    }

    const message = document.createElement("div");
    message.classList.add("p2TextMessage");
    message.innerText = `${messageInput}`;

    p2Messagesaver.push(messageInput);
    localStorage.setItem("p2Messages", JSON.stringify(p2Messagesaver));

    messageContainer.appendChild(message);

    inputEl.value = "";
  });
}
p2();

const deleteChat = document.getElementById("deleteChat");

deleteChat.addEventListener("click", () => {
  const confirmDelete = confirm("Bist du sicher? All chats wird gelöcht");
  if (!confirmDelete) return;

  localStorage.clear();
  window.location.reload();
});

const reportChat = document.getElementById("reportChat");
reportChat.addEventListener("click", () => {
  const confirmreport = confirm("diesen Chat melden?");
  if (!confirmreport) return;

  document.querySelector(".rightActions").classList.add("disabled");
  const sendMessageSection = document.querySelectorAll(".sendMessageSection");
  sendMessageSection.forEach((section) => {
    section.classList.add("disabled");
  });
});
