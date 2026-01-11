// 应用主逻辑
let currentCategoryId = null;
let currentProblemId = null;
let currentStep = 0;
let showAllSteps = false;

// 页面切换函数
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });
  const page = document.getElementById(pageId);
  if (page) {
    page.classList.add('active');
  }
}

function showHome() {
  showPage('home-page');
  renderCategories();
  currentCategoryId = null;
  currentProblemId = null;
}

function showCategory(categoryId) {
  currentCategoryId = categoryId;
  showPage('category-page');
  renderCategoryPage(categoryId);
}

function showProblem(problemId) {
  currentProblemId = problemId;
  showPage('problem-page');
  renderProblemDetail(problemId);
  currentStep = 0;
  showAllSteps = false;
}

// 渲染分类列表
function renderCategories() {
  const grid = document.getElementById('categories-grid');
  if (!grid) return;
  
  grid.innerHTML = categories.map(category => `
    <a href="#" class="category-card" onclick="showCategory('${category.id}'); return false;">
      <div class="category-icon">${category.icon}</div>
      <h3>${category.name}</h3>
      <p>${category.description}</p>
      <div class="problem-count">${category.problemCount} 道题目</div>
    </a>
  `).join('');
}

// 渲染分类页面
function renderCategoryPage(categoryId) {
  const category = categories.find(c => c.id === categoryId);
  if (!category) {
    showHome();
    return;
  }

  document.getElementById('category-icon').textContent = category.icon;
  document.getElementById('category-name').textContent = category.name;
  document.getElementById('category-description').textContent = category.description;

  const categoryProblems = problems.filter(p => p.categoryId === categoryId);
  const problemsList = document.getElementById('problems-list');
  
  if (categoryProblems.length === 0) {
    problemsList.innerHTML = '<div class="empty-state"><p>该分类下暂无题目，敬请期待！</p></div>';
    return;
  }

  problemsList.innerHTML = categoryProblems.map(problem => {
    const difficultyColor = getDifficultyColor(problem.difficulty);
    const difficultyText = getDifficultyText(problem.difficulty);
    
    return `
      <a href="#" class="problem-card" onclick="showProblem('${problem.id}'); return false;">
        <div class="problem-header">
          <h3>${problem.title}</h3>
          <span class="difficulty-badge" style="background-color: ${difficultyColor}">
            ${difficultyText}
          </span>
        </div>
        <p class="problem-question">${problem.question}</p>
        <div class="problem-footer">
          <div class="tags">
            ${problem.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
          </div>
          <div class="step-count">${problem.steps.length} 个解题步骤</div>
        </div>
      </a>
    `;
  }).join('');
}

// 渲染题目详情
function renderProblemDetail(problemId) {
  const problem = problems.find(p => p.id === problemId);
  if (!problem) {
    showCategory(currentCategoryId);
    return;
  }

  // 更新返回按钮
  const backBtn = document.getElementById('back-to-category');
  if (backBtn) {
    backBtn.setAttribute('onclick', `showCategory('${problem.categoryId}'); return false;`);
  }

  // 更新题目信息
  document.getElementById('problem-title').textContent = problem.title;
  const difficultyColor = getDifficultyColor(problem.difficulty);
  const difficultyText = getDifficultyText(problem.difficulty);
  const difficultyBadge = document.getElementById('problem-difficulty');
  difficultyBadge.textContent = difficultyText;
  difficultyBadge.style.backgroundColor = difficultyColor;

  // 更新标签
  const tagsSection = document.getElementById('problem-tags');
  tagsSection.innerHTML = problem.tags.map(tag => 
    `<span class="tag">${tag}</span>`
  ).join('');

  // 更新题目
  document.getElementById('problem-question').textContent = problem.question;

  // 渲染步骤
  renderSteps(problem);

  // 更新关键知识点
  const keyPointsList = document.getElementById('key-points-list');
  keyPointsList.innerHTML = problem.keyPoints.map(point => 
    `<li>${point}</li>`
  ).join('');

  // 重置状态
  currentStep = 0;
  showAllSteps = false;
  updateStepButtons(problem);
}

// 渲染解题步骤
function renderSteps(problem) {
  const container = document.getElementById('steps-container');
  const displayedSteps = showAllSteps ? problem.steps : problem.steps.slice(0, currentStep + 1);

  container.innerHTML = displayedSteps.map(step => `
    <div class="step-card">
      <div class="step-number">${step.step}</div>
      <div class="step-content">
        <h3 class="step-title">${step.title}</h3>
        <div class="step-main">
          <pre class="step-text">${step.content}</pre>
        </div>
        <div class="step-explanation">
          <strong>💭 思路解析：</strong>
          <p>${step.explanation}</p>
        </div>
        ${step.tip ? `
          <div class="step-tip">
            <strong>✨ 学霸技巧：</strong>
            <p>${step.tip}</p>
          </div>
        ` : ''}
      </div>
    </div>
  `).join('');
}

// 更新步骤按钮
function updateStepButtons(problem) {
  const showAllBtn = document.getElementById('show-all-btn');
  const nextStepBtn = document.getElementById('next-step-btn');

  if (showAllSteps) {
    if (showAllBtn) showAllBtn.style.display = 'none';
    if (nextStepBtn) nextStepBtn.style.display = 'none';
  } else {
    if (showAllBtn) showAllBtn.style.display = currentStep < problem.steps.length - 1 ? 'inline-block' : 'none';
    if (nextStepBtn) nextStepBtn.style.display = currentStep < problem.steps.length - 1 ? 'inline-block' : 'none';
  }
}

// 显示所有步骤
function showAllStepsHandler() {
  if (!currentProblemId) return;
  const problem = problems.find(p => p.id === currentProblemId);
  if (!problem) return;

  showAllSteps = true;
  renderSteps(problem);
  updateStepButtons(problem);
}

// 下一步
function nextStep() {
  if (!currentProblemId) return;
  const problem = problems.find(p => p.id === currentProblemId);
  if (!problem) return;

  if (currentStep < problem.steps.length - 1) {
    currentStep++;
    renderSteps(problem);
    updateStepButtons(problem);
  }
}

// 获取难度颜色
function getDifficultyColor(difficulty) {
  switch (difficulty) {
    case 'easy': return '#52c41a';
    case 'medium': return '#faad14';
    case 'hard': return '#ff4d4f';
    default: return '#666';
  }
}

// 获取难度文本
function getDifficultyText(difficulty) {
  switch (difficulty) {
    case 'easy': return '简单';
    case 'medium': return '中等';
    case 'hard': return '困难';
    default: return difficulty;
  }
}

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', () => {
  renderCategories();
  showHome();
});
