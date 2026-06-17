document.addEventListener('DOMContentLoaded', () => {

  document.querySelectorAll('.glow-card').forEach((card) => {
    const offset = (Math.random() * -9).toFixed(2);
    card.style.animationDelay = `${offset}s`;
  });

  /* ---------- Index page: "Read more" profile toggle ---------- */
  const readMoreBtn = document.getElementById('readMoreBtn');
  const profileExtra = document.getElementById('profileExtra');

  if (readMoreBtn && profileExtra) {
    readMoreBtn.addEventListener('click', () => {
      const isOpen = profileExtra.classList.toggle('is-open');
      readMoreBtn.setAttribute('aria-expanded', String(isOpen));

      const label = readMoreBtn.querySelector('.label');
      const caret = readMoreBtn.querySelector('.caret');
      if (label) label.textContent = isOpen ? 'Show less' : 'Read more';
      if (caret) caret.textContent = isOpen ? '↑' : '↓';
    });
  }

});

document.addEventListener('DOMContentLoaded', () => {

  document.querySelectorAll('.glow-card').forEach((card) => {
    const offset = (Math.random() * -9).toFixed(2);
    card.style.animationDelay = `${offset}s`;
  });

  const readMoreBtn = document.getElementById('readMoreBtn');
  const profileExtra = document.getElementById('profileExtra');

  if (readMoreBtn && profileExtra) {
    readMoreBtn.addEventListener('click', () => {
      const isOpen = profileExtra.classList.toggle('is-open');
      readMoreBtn.setAttribute('aria-expanded', String(isOpen));

      const label = readMoreBtn.querySelector('.label');
      const caret = readMoreBtn.querySelector('.caret');
      if (label) label.textContent = isOpen ? 'Show less' : 'Read more';
      if (caret) caret.textContent = isOpen ? '↑' : '↓';
    });
  }

  function setToolResult(el, text, state) {
    if (!el) return;
    el.textContent = text;
    el.classList.remove('has-value', 'is-error');
    if (state === 'value') el.classList.add('has-value');
    if (state === 'error') el.classList.add('is-error');
  }

  const calcOps = document.getElementById('calcOps');
  const calcResult = document.getElementById('calcResult');

  if (calcOps && calcResult) {
    const num1Input = document.getElementById('calcNum1');
    const num2Input = document.getElementById('calcNum2');

    calcOps.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-op]');
      if (!btn) return;

      const n1 = parseFloat(num1Input.value);
      const n2 = parseFloat(num2Input.value);

      if (Number.isNaN(n1) || Number.isNaN(n2)) {
        setToolResult(calcResult, 'Please enter valid numbers in both fields.', 'error');
        return;
      }

      let result;
      let symbol;

      switch (btn.dataset.op) {
        case 'add':
          result = n1 + n2;
          symbol = '+';
          break;
        case 'subtract':
          result = n1 - n2;
          symbol = '−';
          break;
        case 'multiply':
          result = n1 * n2;
          symbol = '×';
          break;
        case 'divide':
          if (n2 === 0) {
            setToolResult(calcResult, 'Cannot divide by zero.', 'error');
            return;
          }
          result = n1 / n2;
          symbol = '÷';
          break;
        default:
          return;
      }

      const rounded = Math.round(result * 10000) / 10000;
      setToolResult(calcResult, `${n1} ${symbol} ${n2} = ${rounded}`, 'value');
    });
  }

  const bmiCheckBtn = document.getElementById('bmiCheckBtn');
  const bmiResult = document.getElementById('bmiResult');

  if (bmiCheckBtn && bmiResult) {
    const heightInput = document.getElementById('bmiHeight');
    const weightInput = document.getElementById('bmiWeight');

    bmiCheckBtn.addEventListener('click', () => {
      const heightCm = parseFloat(heightInput.value);
      const weightKg = parseFloat(weightInput.value);

      if (Number.isNaN(heightCm) || Number.isNaN(weightKg) || heightCm <= 0 || weightKg <= 0) {
        setToolResult(bmiResult, 'Please enter a valid height and weight.', 'error');
        return;
      }

      const heightM = heightCm / 100;
      const bmi = weightKg / (heightM * heightM);
      const bmiRounded = Math.round(bmi * 10) / 10;

      let category;
      if (bmi < 18.5) category = 'Underweight';
      else if (bmi < 25) category = 'Normal weight';
      else if (bmi < 30) category = 'Overweight';
      else category = 'Obese';

      setToolResult(bmiResult, `Your BMI is ${bmiRounded} — ${category}.`, 'value');
    });
  }

  const taxCalcBtn = document.getElementById('taxCalcBtn');
  const taxResult = document.getElementById('taxResult');

  if (taxCalcBtn && taxResult) {
    const incomeInput = document.getElementById('taxIncome');

    const brackets = [
      { upTo: 5000, rate: 0 },
      { upTo: 20000, rate: 0.01 },
      { upTo: 35000, rate: 0.03 },
      { upTo: 50000, rate: 0.08 },
      { upTo: 70000, rate: 0.13 },
      { upTo: 100000, rate: 0.21 },
      { upTo: Infinity, rate: 0.24 },
    ];

    function calculateTax(income) {
      let tax = 0;
      let lastThreshold = 0;

      for (const bracket of brackets) {
        if (income <= lastThreshold) break;
        const taxableInThisBracket = Math.min(income, bracket.upTo) - lastThreshold;
        tax += taxableInThisBracket * bracket.rate;
        lastThreshold = bracket.upTo;
      }

      return tax;
    }

    taxCalcBtn.addEventListener('click', () => {
      const income = parseFloat(incomeInput.value);

      if (Number.isNaN(income) || income < 0) {
        setToolResult(taxResult, 'Please enter a valid annual income.', 'error');
        return;
      }

      const tax = calculateTax(income);
      const taxRounded = Math.round(tax * 100) / 100;
      const effectiveRate = income > 0 ? Math.round((tax / income) * 1000) / 10 : 0;

      setToolResult(
        taxResult,
        `Estimated tax payable: RM ${taxRounded.toLocaleString()} (effective rate ${effectiveRate}%).`,
        'value'
      );
    });
  }

  const unitOps = document.getElementById('unitOps');
  const unitResult = document.getElementById('unitResult');

  if (unitOps && unitResult) {
    const unitInput = document.getElementById('unitInput');

    const conversions = {
      'cm-m': { factor: 1 / 100, label: 'cm', toLabel: 'm' },
      'm-cm': { factor: 100, label: 'm', toLabel: 'cm' },
      'm-km': { factor: 1 / 1000, label: 'm', toLabel: 'km' },
      'km-m': { factor: 1000, label: 'km', toLabel: 'm' },
    };

    unitOps.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-conv]');
      if (!btn) return;

      unitOps.querySelectorAll('button[data-conv]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      const value = parseFloat(unitInput.value);

      if (Number.isNaN(value)) {
        setToolResult(unitResult, 'Please enter a valid number first.', 'error');
        return;
      }

      const conv = conversions[btn.dataset.conv];
      const converted = value * conv.factor;
      const convertedRounded = Math.round(converted * 100000) / 100000;

      setToolResult(unitResult, `${value} ${conv.label} = ${convertedRounded} ${conv.toLabel}`, 'value');
    });
  }

});