const form = document.querySelector("#grade-form");
const report = document.querySelector("#report");
const reportTitle = document.querySelector("#report-title");
const resultBadge = document.querySelector("#result-badge");
const resultMessage = document.querySelector("#result-message");

const gradeFields = [
  { name: "english", resultId: "english-result" },
  { name: "mathematics", resultId: "mathematics-result" },
  { name: "science", resultId: "science-result" },
];

const formatGrade = (grade) =>
  `${Number.isInteger(grade) ? grade : grade.toFixed(2).replace(/0+$/, "").replace(/\.$/, "")}%`;

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.reportValidity()) {
    return;
  }

  const formData = new FormData(form);
  const studentName = formData.get("studentName").trim();
  const grades = gradeFields.map(({ name }) => Number(formData.get(name)));
  const average = grades.reduce((total, grade) => total + grade, 0) / grades.length;
  const passed = average >= 50;

  reportTitle.textContent = `${studentName}'s grade summary`;

  gradeFields.forEach(({ resultId }, index) => {
    document.querySelector(`#${resultId}`).textContent = formatGrade(grades[index]);
  });

  document.querySelector("#average-result").textContent = formatGrade(
    Math.round(average * 100) / 100,
  );
  resultBadge.textContent = passed ? "PASSED" : "FAILED";
  resultBadge.className = `result-badge ${passed ? "pass" : "fail"}`;
  resultMessage.textContent = passed
    ? `Congratulations, ${studentName}! You passed the course.`
    : "You have failed.";
  resultMessage.className = `result-message ${passed ? "pass" : "fail"}`;
  report.hidden = false;
});
