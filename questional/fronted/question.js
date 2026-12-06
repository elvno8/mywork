fetch('http://localhost:3000/question')
  .then(response => response.json())
  .then(data => {
    document.querySelector('.questionText').textContent = data.title;
    document.querySelectorAll('.questionCount').forEach(span => span.textContent = data.question_list_count);
    document.querySelector('.optionText').textContent = data.options;
  });