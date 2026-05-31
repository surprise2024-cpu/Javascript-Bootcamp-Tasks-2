//Retrieving inputs from Html
function processForm(event) {
    event.preventDefault(); //Stop the form from submitting and refreshing the page

    const name = document.getElementById("studentName").value.trim();
    const mark = parseInt(document.getElementById("studentMark").value);

    const resultDiv = document.getElementById("result");
    const studentList = document.getElementById("studentList");

    if (name === "" || mark < 0 || mark > 100)
        {
        resultDiv.textContent = "Please enter a valid student name and mark between 0 and 100.";
        return;
    }

    //Grading
    let grade, status;
    if (mark >= 80 && mark <= 100)
        {
            grade = "Distinction";
            status = "Pass";
    } 
    else if (mark >= 65 && mark <= 79) 
        {
            grade = "Merit";
            status = "Pass";
    } 
    else if(mark >= 50 && mark <= 64) 
    {
        grade = "Pass";
        status = "Pass";
    }
    else if (mark >= 0 && mark <= 49)
    {
        grade = "Fail";
        status = "Fail";
    }
    else {
        console.log("Invalid mark. Please enter a mark between 0 and 100.");
    }

    resultDiv.textContent = `Name: ${name}, Grade: ${grade}, Status: ${status}.`;

    //studentList  
    const listItem = document.createElement("li");
    listItem.textContent = `Name: ${name}, Mark: ${mark}, Grade: ${grade}, Status: ${status}`;
    studentList.appendChild(listItem);

    document.getElementById("studentName").value = ""; 
    document.getElementById("studentMark").value = ""; 
}

document.getElementById("gradeForm").addEventListener("submit", processForm);
