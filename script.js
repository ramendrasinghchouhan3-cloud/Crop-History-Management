const firebaseConfig = {
  apiKey: "AIzaSyDGuOkgWl0DMxRJHJPotaBWXVxC20N3hl8",
  authDomain: "crop-managment-app.firebaseapp.com",
  projectId: "crop-managment-app",
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

function signup() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    auth.createUserWithEmailAndPassword(email, password)
    .then(() => alert("Signup Successful ✅"))
    .catch(error => alert(error.message));
}

function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    auth.signInWithEmailAndPassword(email, password)
    .then(() => {
        alert("Login Successful ✅");
        window.location.href = "dashboard.html";
    })
    .catch(error => alert(error.message));
}