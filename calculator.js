
const validResults = [];

const form = document.getElementById('calc-form');
const xInputEl = document.getElementById('x');
const operatorEl = document.getElementById('operator');
const yInputEl = document.getElementById('y');
const resultsBody = document.getElementById('resultsBody');
const summaryEl = document.getElementById('summary');
const clearBtn = document.getElementById('clearBtn');

function formatNumber(n) {
  if (!Number.isFinite(n)) return String(n);
  return Number.isInteger(n) ? n.toString() : n.toFixed(6).replace(/\.?(0+)$/, '');
}

function updateSummary() {
  if (validResults.length === 0) {
    summaryEl.innerHTML = '<p>No valid results to summarize.</p>';
    return;
  }

  let total = 0;
  let min = validResults[0];
  let max = validResults[0];

  for (let i = 0; i < validResults.length; i++) {
    const val = validResults[i];
    total += val;
    if (val < min) min = val;
    if (val > max) max = val;
  }

  const avg = total / validResults.length;

  summaryEl.innerHTML =
    '<table class="summary-table">' +
      '<tr><th>Minimum</th><th>Maximum</th><th>Average</th><th>Total</th></tr>' +
      '<tr>' +
        '<td>' + formatNumber(min) + '</td>' +
        '<td>' + formatNumber(max) + '</td>' +
        '<td>' + formatNumber(avg) + '</td>' +
        '<td>' + formatNumber(total) + '</td>' +
      '</tr>' +
    '</table>';
}

function addResultRow(xRaw, operator, yRaw, resultText) {
  const tr = document.createElement('tr');
  const tdX = document.createElement('td');
  const tdOp = document.createElement('td');
  const tdY = document.createElement('td');
  const tdRes = document.createElement('td');

  tdX.textContent = xRaw;
  tdOp.textContent = operator;
  tdY.textContent = yRaw;
  tdRes.textContent = resultText;

  tr.appendChild(tdX);
  tr.appendChild(tdOp);
  tr.appendChild(tdY);
  tr.appendChild(tdRes);

  resultsBody.appendChild(tr);
}

function computeAndRecord(xRaw, operator, yRaw) {
  const x = Number(xRaw);
  const y = Number(yRaw);
  let resultText = '';
  let isValid = true;
  let numericResult = NaN;

  if (isNaN(x) || isNaN(y)) {
    resultText = 'wrong input number';
    isValid = false;
  } else {
    switch (operator) {
      case '+':
        numericResult = x + y;
        resultText = formatNumber(numericResult);
        break;
      case '-':
        numericResult = x - y;
        resultText = formatNumber(numericResult);
        break;
      case '*':
        numericResult = x * y;
        resultText = formatNumber(numericResult);
        break;
      case '/':
        if (y === 0) {
          resultText = 'division by zero error';
          isValid = false;
        } else {
          numericResult = x / y;
          resultText = formatNumber(numericResult);
        }
        break;
      case '%':
        if (y === 0) {
          resultText = 'modulus by zero error';
          isValid = false;
        } else {
          numericResult = x % y;
          resultText = formatNumber(numericResult);
        }
        break;
      default:
        resultText = 'computation error';
        isValid = false;
    }
  }

  addResultRow(xRaw, operator, yRaw, resultText);

  if (isValid) {
    validResults.push(numericResult);
    updateSummary();
  } else if (validResults.length === 0) {
    updateSummary();
  }
}

form.addEventListener('submit', function (ev) {
  ev.preventDefault();
  const xVal = xInputEl.value.trim();
  const opVal = operatorEl.value;
  const yVal = yInputEl.value.trim();

  computeAndRecord(xVal, opVal, yVal);

  xInputEl.focus();
});

clearBtn.addEventListener('click', function () {
  validResults.length = 0;
  resultsBody.innerHTML = '';
  updateSummary();
});

// Initialize summary 
updateSummary();
