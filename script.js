let inputA = 0;
let inputB = 0;

function toggleInput(which) {
  if (which === "A") {
    inputA = inputA === 0 ? 1 : 0;
    const btnA = document.getElementById("btn-a");
    btnA.innerText = inputA;
    btnA.className = `toggle-btn ${inputA ? "on" : "off"}`;
  } else {
    inputB = inputB === 0 ? 1 : 0;
    const btnB = document.getElementById("btn-b");
    btnB.innerText = inputB;
    btnB.className = `toggle-btn ${inputB ? "on" : "off"}`;
  }
  updateSimulation();
}

function evaluateLogic(gate, a, b) {
  switch (gate) {
    case "AND":        return [a & b];
    case "OR":         return [a | b];
    case "NOT":        return [a === 0 ? 1 : 0];
    case "NAND":       return [(a & b) === 0 ? 1 : 0];
    case "NOR":        return [(a | b) === 0 ? 1 : 0];
    case "XOR":        return [a ^ b];
    case "XNOR":       return [(a ^ b) === 0 ? 1 : 0];
    case "HALF_ADDER": return [a ^ b, a & b]; // [Sum, Carry]
    default:           return [0];
  }
}

function updateSimulation() {
  const gate = document.getElementById("gate-select").value;
  const groupB = document.getElementById("group-b");
  const out2Group = document.getElementById("out2-group");
  const out1Label = document.getElementById("out1-label");
  const gateLabel = document.getElementById("gate-label");
  const expr = document.getElementById("boolean-expr");

  // Configure UI based on single-input vs two-input gates
  if (gate === "NOT") {
    groupB.classList.add("hidden");
  } else {
    groupB.classList.remove("hidden");
  }

  if (gate === "HALF_ADDER") {
    out2Group.classList.remove("hidden");
    out1Label.innerText = "Sum (S)";
    gateLabel.innerText = "HALF ADDER";
    expr.innerText = "S = A ⊕ B | C = A · B";
  } else {
    out2Group.classList.add("hidden");
    out1Label.innerText = "Output Y";
    gateLabel.innerText = gate;
    const formulas = {
      AND: "Y = A · B",
      OR: "Y = A + B",
      NOT: "Y = A'",
      NAND: "Y = (A · B)'",
      NOR: "Y = (A + B)'",
      XOR: "Y = A ⊕ B",
      XNOR: "Y = (A ⊕ B)'"
    };
    expr.innerText = formulas[gate];
  }

  // Evaluate current state
  const res = evaluateLogic(gate, inputA, inputB);
  const led1 = document.getElementById("led-1");
  led1.innerText = res[0];
  led1.className = `led ${res[0] ? "on" : "off"}`;

  if (res.length > 1) {
    const led2 = document.getElementById("led-2");
    led2.innerText = res[1];
    led2.className = `led ${res[1] ? "on" : "off"}`;
  }

  renderTruthTable(gate);
}

function renderTruthTable(gate) {
  const thead = document.getElementById("table-head");
  const tbody = document.getElementById("table-body");
  tbody.innerHTML = "";

  if (gate === "NOT") {
    thead.innerHTML = "<th>A</th><th>Output (Y)</th>";
    [0, 1].forEach((a) => {
      const [y] = evaluateLogic(gate, a, 0);
      const row = document.createElement("tr");
      if (a === inputA) row.classList.add("active-row");
      row.innerHTML = `<td>${a}</td><td>${y}</td>`;
      tbody.appendChild(row);
    });
    return;
  }

  if (gate === "HALF_ADDER") {
    thead.innerHTML = "<th>A</th><th>B</th><th>Sum (S)</th><th>Carry (C)</th>";
  } else {
    thead.innerHTML = "<th>A</th><th>B</th><th>Output (Y)</th>";
  }

  const combinations = [
    [0, 0],
    [0, 1],
    [1, 0],
    [1, 1]
  ];

  combinations.forEach(([a, b]) => {
    const out = evaluateLogic(gate, a, b);
    const row = document.createElement("tr");
    if (a === inputA && b === inputB) row.classList.add("active-row");

    if (gate === "HALF_ADDER") {
      row.innerHTML = `<td>${a}</td><td>${b}</td><td>${out[0]}</td><td>${out[1]}</td>`;
    } else {
      row.innerHTML = `<td>${a}</td><td>${b}</td><td>${out[0]}</td>`;
    }
    tbody.appendChild(row);
  });
}

// Initialize on load
updateSimulation();