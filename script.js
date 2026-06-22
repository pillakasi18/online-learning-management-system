// ================================
// Course Enrollment
// ================================

function enroll(courseName)
{
    alert("Successfully Enrolled in " + courseName);
}

// ================================
// Quiz Score Calculation
// ================================

function calculateScore()
{
    let score = 0;

    let q1 = document.querySelector('input[name="q1"]:checked');
    let q2 = document.querySelector('input[name="q2"]:checked');
    let q3 = document.querySelector('input[name="q3"]:checked');
    let q4 = document.querySelector('input[name="q4"]:checked');
    let q5 = document.querySelector('input[name="q5"]:checked');

    if(q1) score += parseInt(q1.value);
    if(q2) score += parseInt(q2.value);
    if(q3) score += parseInt(q3.value);
    if(q4) score += parseInt(q4.value);
    if(q5) score += parseInt(q5.value);

    document.getElementById("result").innerHTML =
        "Your Score: " + score + " / 5";

    if(score >= 3)
    {
        alert("Congratulations! Quiz Passed");
    }
    else
    {
        alert("Quiz Failed. Try Again");
    }
}

// ================================
// Explore Courses Button
// ================================

function exploreCourses()
{
    window.location.href = "courses.html";
}

// ================================
// Login Validation (Basic)
// ================================

function loginUser()
{
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(email === "" || password === "")
    {
        alert("Please fill all fields");
        return;
    }

    alert("Login Successful");

    window.location.href = "dashboard.html";
}

// ================================
// Registration Validation (Basic)
// ================================

function registerUser()
{
    let name = document.getElementById("name").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;

    if(name === "" || email === "" || password === "")
    {
        alert("Please fill all fields");
        return;
    }

    alert("Registration Successful");

    window.location.href = "login.html";
}
function loadQuiz(level)
{
    alert("You selected: " + level);
}