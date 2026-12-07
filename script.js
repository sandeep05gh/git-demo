
function register() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let branch = document.getElementById("branch").value;

    if(name === "" || email === "" || branch === "") {
        document.getElementById("result").innerHTML = "Fill all details";
    }
    else {
        document.getElementById("result").innerHTML =
            "Welcome " + name + "! Registration Successful";
    }
}
