const students = Array.from({length: 37}, (_, i) => `Student ${i+1}`); // sample data
const pageSize = 10;
let currentPage = Number(localStorage.getItem('page')) || 1;

const listEl = document.getElementById('list');
const pageInfo = document.getElementById('pageInfo');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function render() {
  const start = (currentPage - 1) * pageSize;
  const pageItems = students.slice(start, start + pageSize);

  listEl.innerHTML = '';
  pageItems.forEach(s => {
    const li = document.createElement('li');
    li.textContent = s;
    listEl.appendChild(li);
  });

  pageInfo.textContent = `Page ${currentPage} of ${Math.ceil(students.length / pageSize)}`;

  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage * pageSize >= students.length;

  localStorage.setItem('page', currentPage); // maintain state
}

prevBtn.addEventListener('click', () => {
  if (currentPage > 1) { currentPage--; render(); }
});

nextBtn.addEventListener('click', () => {
  if (currentPage * pageSize < students.length) { currentPage++; render(); }
});

// initial render
render();
