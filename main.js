// Online JavaScript compiler (editor)
// Write and run JavaScript online using this JS editor.

console.log("Try clicking the Run button.");

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function getGrade(mark) {
    if (mark >= 85) {
        return "A - Excellent";
    }
    else if (mark >= 75) {
        return "B - Very Good";
    }
    else if (mark >= 60) {
        return "C - Good";
    }
    else if (mark >= 50) {
        return "D - Pass";
    }
    else {
        return "F - Fail";
    }
}

rl.question("Enter student name: ", function(name) {

    rl.question("Enter Maths: ", function(a) {
    rl.question("Enter Java: ", function(b) {
    rl.question("Enter English: ", function(c) {
    rl.question("Enter Economics: ", function(d) {
    rl.question("Enter History: ", function(e) {

        let maths = Number(a);
        let java = Number(b);
        let english = Number(c);
        let economics = Number(d);
        let history = Number(e);

        let total = maths + java + english + economics + history;
        let average = total / 5;
        let cgpa = average / 25;

        console.log("\n===== STUDENT REPORT =====");

        console.log("Student Name: " + name);

        console.log("\nMaths: " + maths + " - " + getGrade(maths));
        console.log("Java: " + java + " - " + getGrade(java));
        console.log("English: " + english + " - " + getGrade(english));
        console.log("Economics: " + economics + " - " + getGrade(economics));
        console.log("History: " + history + " - " + getGrade(history));

        console.log("\n===== FINAL RESULT =====");

        console.log("Total: " + total);
        console.log("Average: " + average.toFixed(2));
        console.log("CGPA: " + cgpa.toFixed(2));
        console.log("Final Grade: " + getGrade(average));

        rl.close();

    });
    });
    });
    });
    });
});
