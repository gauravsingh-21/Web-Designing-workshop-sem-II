function createInputs() {
  const numSubjects = document.getElementById("numSubjects").value;
  const marksDiv = document.getElementById("marksInputs");
  marksDiv.innerHTML = "";

  for (let i = 0; i < numSubjects; i++) {
    const input = document.createElement("input");
    input.type = "number";
    input.placeholder = `Marks for Subject ${i + 1}`;
    input.className = "marks";
    marksDiv.appendChild(input);
  }
}

function calculateResult() {
  const marks = document.querySelectorAll(".marks");
  let total = 0;
  let pass = true;

  marks.forEach(input => {
    const val = parseFloat(input.value) || 0;
    total += val;
    if (val < 40) pass = false;
  });

  const average = total / marks.length;

  let grade = "";
  if (average >= 90) grade = "A+";
  else if (average >= 75) grade = "A";
  else if (average >= 60) grade = "B";
  else if (average >= 40) grade = "C";
  else grade = "F";

  document.getElementById("output").innerHTML = `
    <p><strong>Total Marks:</strong> ${total}</p>
    <p><strong>Average Marks:</strong> ${average.toFixed(2)}</p>
    <p><strong>Grade:</strong> ${grade}</p>
    <p><strong>Result:</strong> ${pass ? "Pass" : "Fail"}</p>
  `;
}