
const users = [
    { username: "admin", password: "admin123", role: "Admin" },
    { username: "principal", password: "pri123", role: "Principal" },
    { username: "hod", password: "hod123", role: "HOD" },
    { username: "teacher", password: "tea123", role: "Teacher" },
    { username: "student", password: "stu123", role: "Student" }
];

document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const role = document.getElementById("role").value;
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    const user = users.find(u =>
        u.username === username &&
        u.password === password &&
        u.role === role
    );

    if (user) {

        sessionStorage.setItem("loggedInUser", JSON.stringify({
            username: user.username,
            role: user.role
        }));

        window.location.href = "index.html";

    } else {

        document.getElementById("message").textContent =
            "Invalid username, password or role!";

    }
});

