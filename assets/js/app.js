const inputBill = document.querySelector(".bill__input");
const numPeople = document.querySelector(".bill__people-input");
const msgErr = document.querySelector(".msg-err");
const inputCustomTip = document.querySelector(".bill__btn--custom");
const btnReset = document.querySelector(".btn__reset");
const billBtn = document.querySelectorAll(".bill__btn:not(.bill__btn--custom)");
const tipAmount = document.querySelector("#amount__value");
const total = document.querySelector("#total__value");

function validateInput(e, input) {
  const val = e.target.value;
  const regexHastaDos = /^\d+(\.\d+)?$/;
  cleanValuesFinals();
  if(!regexHastaDos.test(val)) {
    input.value = val.replace(/\D/g, '');
  }

  activeButonReset();
}

function activeButonReset() {
    if(inputBill.value > 0 || numPeople.value > 0) {
        btnReset.classList.add("btn__reset--completed");
    } else {
        btnReset.classList.remove("btn__reset--completed")
    }
}

function validaMsgNumPeople() {
  const valPeople = numPeople.value;
  switchMsgNumPeople(valPeople < 1);
}

function switchMsgNumPeople(val) {
  if (val) {
    numPeople.classList.add("input-err");
    msgErr.style.opacity = 1;
  } else {
    numPeople.classList.remove("input-err");
    msgErr.style.opacity = 0;
  }
}

function validaRangeCustomTip() {
    if (inputCustomTip.value < 1) inputCustomTip.value = "";
    if (inputCustomTip.value > 100) inputCustomTip.value = "100"
}

function resetValues() {
  inputBill.value = 0;
  numPeople.value = 0;
  activeButonReset();
  cleanValuesFinals();
}

function firstFocusValue(e, input) {
  let valueIn = e.target.value;
  if(valueIn == 0) input.value = "";
}

function valBlurValue(e, input) {
  let valueIn = e.target.value;
  if(valueIn == "") input.value = 0;
}

function calculate(percent) {
  const valBill = inputBill.value;
  const valNumPeople = numPeople.value;
  if(valNumPeople < 1 || valBill < 1) return;
  const tipAmountPerson = calculoTipAmount(valBill, valNumPeople, percent);
  tipAmount.textContent = tipAmountPerson;
  total.textContent = calculoTotal(valBill, valNumPeople, tipAmountPerson);
}

function calculoTipAmount(valBill, valNumPeople, valPorcentaje) {
  return roundedValuesFinals(((valBill * valPorcentaje) / 100) / valNumPeople);
}

function calculoTotal(valBill, valNumPeople, tipAmountPerson) {
  return roundedValuesFinals((valBill / valNumPeople) + tipAmountPerson);
}

function cleanValuesFinals() {
  tipAmount.textContent = '0.00';
  total.textContent = '0.00';
}

function roundedValuesFinals(num) {
  return Math.round((num + Number.EPSILON) * 100) / 100;
}

function calculateByBtns(e) {
  const percent = e.target.textContent.replaceAll("%", "");
  calculate(percent);
  inputCustomTip.value = '';
}

function calculateByCustom() {
  const val = inputCustomTip.value;
  if(val == '') {
    cleanValuesFinals()
  } else {
    calculate(val)
  }
}

function resetCustom() {
  inputCustomTip.value = '';
}

document.addEventListener("DOMContentLoaded", () => {
  inputBill.addEventListener("change", (e) => {
    resetCustom();
    validateInput(e, inputBill);
  });

  inputBill.addEventListener("focus", (e) => {
    firstFocusValue(e, inputBill)
  });

  inputBill.addEventListener("blur", (e) => {
    valBlurValue(e, inputBill)
  });

  numPeople.addEventListener("change", (e) => {
    resetCustom();
    validateInput(e, numPeople);
  });

  inputCustomTip.addEventListener("change", (e) => {
    validateInput(e, inputCustomTip);
    validaRangeCustomTip();
    calculateByCustom()
  });

  numPeople.addEventListener("blur", (e) => {
    valBlurValue(e, numPeople)
    validaMsgNumPeople();
  });

  numPeople.addEventListener("focus", (e) => {
    firstFocusValue(e, numPeople);
    switchMsgNumPeople(false);
  });

  btnReset.addEventListener("click", () => {
    resetValues();
  });

  billBtn.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      calculateByBtns(e);
    })
  })
});
