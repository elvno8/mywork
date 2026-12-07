let currentQuestionId = null;
// 共 5 道题：点击 4 次“下一题”后到达最后一题
let clickCount = 0;
const maxClicks = 4;

const nextBtn = document.getElementById('nextBtn');
const optionsEl = document.getElementById('options');

// 将题目数据渲染到页面上
function renderQuestion(data) {
  currentQuestionId = data.question_id;
  // 题干
  document.getElementById('questionText').textContent = data.title;
  // 题目总数
  document.querySelectorAll('.questionCount').forEach(span => span.textContent = data.question_list_count);

  // 清空旧选项
  optionsEl.innerHTML = '';
  data.options.forEach(option => {
    const optionElement = document.createElement('label');
    optionElement.className = 'option';

    const input = document.createElement('input');
    input.className = 'sr-only';
    input.type = 'radio';
    input.name = 'answer';
    input.value = option.label;

    const badge = document.createElement('span');
    badge.className = 'option__badge';
    badge.textContent = option.label;

    const text = document.createElement('span');
    text.className = 'option__text';
    text.textContent = option.content;

    const radio = document.createElement('span');
    radio.className = 'option__radio';
    radio.setAttribute('aria-hidden', 'true');

    optionElement.append(input, badge, text, radio);
    optionsEl.appendChild(optionElement);
  });

  // 未选择答案前不能点击按钮
  nextBtn.disabled = true;
  // 最后一题按钮显示“提交”
  const isLast = clickCount >= maxClicks;
  document.getElementById('nextLabel').textContent = isLast ? '提交' : '下一题';
}

// 首次进入页面获取题目
fetch('http://localhost:3000/question')
  .then(response => response.json())
  .then(renderQuestion);

// 选中选项后才能点击按钮
optionsEl.addEventListener('change', (e) => {
  if (e.target.name === 'answer') {
    nextBtn.disabled = false;
  }
});

// 提交当前答案：普通题获取下一道题，最后一题提交后不再更新题目
nextBtn.addEventListener('click', () => {
  const selectedAnswer = document.querySelector('input[name="answer"]:checked');
  if (!selectedAnswer) {
    alert('请先选择答案');
    return;
  }

  fetch(`http://localhost:3000/answer?question_id=${currentQuestionId}&answer=${selectedAnswer.value}`)
    .then(response => response.json())
    .then(data => {
      // 已经是最后一题，提交后不再获取新题
      if (clickCount >= maxClicks) {
        nextBtn.disabled = true;
        return;
      }
      clickCount++;
      renderQuestion(data);
    });
    //更新当前页面的第x/5题
    document.getElementById('questionText').textContent = `第${clickCount + 1}题`;
    //更新答题进度条的长度
    //document.getElementById('progressPercent').textContent = `${currentQuestionId * 20}%`;
   // document.getElementById('progressFill').style.width = `${currentQuestionId * 100}%`;


    //跳转到结果页
    window.location.href = '/fronted/result.html';
  
});
