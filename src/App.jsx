import { useState } from "react";

const styles = {
  page: {
    fontFamily: "Arial, sans-serif",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "2rem 0",
    backgroundColor: "#f4f4f4",
    minHeight: "100vh",
  },
  card: {
    background: "#fff",
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "1.75rem",
    width: "380px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },
  header: {
    textAlign: "center",
    marginBottom: "1rem",
  },
  tag: {
    display: "inline-block",
    fontSize: "11px",
    padding: "3px 10px",
    borderRadius: "20px",
    backgroundColor: "#dbeafe",
    color: "#1e40af",
    marginBottom: "8px",
  },
  title: {
    fontSize: "26px",
    fontWeight: "400",
    color: "#111",
    margin: 0,
  },
  label: {
    display: "block",
    fontSize: "13px",
    color: "#555",
    marginBottom: "4px",
    marginTop: "14px",
  },
  input: {
    width: "100%",
    padding: "8px 10px",
    fontSize: "14px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    boxSizing: "border-box",
    backgroundColor: "#fff",
    color: "#111",
    outline: "none",
  },
  select: {
    width: "100%",
    padding: "8px 10px",
    fontSize: "14px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    boxSizing: "border-box",
    backgroundColor: "#fff",
    color: "#111",
    outline: "none",
  },
  answerInput: {
    width: "100%",
    padding: "8px 10px",
    fontSize: "14px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    boxSizing: "border-box",
    backgroundColor: "#f5f5f5",
    color: "#111",
  },
  btnCalc: {
    width: "100%",
    marginTop: "14px",
    padding: "9px 0",
    fontSize: "14px",
    backgroundColor: "#0d6efd",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  btnClear: {
    width: "100%",
    marginTop: "8px",
    padding: "9px 0",
    fontSize: "14px",
    backgroundColor: "#e0e0e0",
    color: "#333",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  checkRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginTop: "10px",
  },
  checkLabel: {
    fontSize: "13px",
    fontStyle: "italic",
    color: "#555",
  },
  error: {
    fontSize: "13px",
    color: "#cc0000",
    marginTop: "6px",
    minHeight: "18px",
  },
  divider: {
    borderTop: "1px solid #eee",
    margin: "16px 0",
  },
  buildRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "1rem",
  },
  buildLabel: {
    fontSize: "13px",
    color: "#555",
    minWidth: "38px",
  },
  fixedBadge: {
    display: "inline-block",
    fontSize: "11px",
    padding: "3px 8px",
    borderRadius: "20px",
    backgroundColor: "#dcfce7",
    color: "#166534",
    marginTop: "12px",
    textAlign: "center",
    width: "100%",
    boxSizing: "border-box",
  },
};

// Lo que se corrigió en cada versión
const correcciones = {
  prototype: "Versión de referencia. Funciona correctamente.",
  1: "V1 corregida: todas las operaciones funcionan correctamente.",
  2: "V2 corregida: Suma realiza adición numérica. Concatenar une como texto.",
  3: "V3 corregida: todas las operaciones funcionan correctamente.",
  4: "V4 corregida: Resta y División preservan decimales, no truncan.",
  5: "V5 corregida: Resta y División preservan decimales, no truncan.",
  6: "V6 corregida: decimales preservados. División por cero muestra error en lugar de Infinity.",
  7: "V7 corregida: Suma, Resta, Multiplicación, División y Concatenar funcionan correctamente sin acumulación de estado.",
  8: "V8 corregida: Resta con signos correctos. División en orden n1/n2. Concatenar en orden correcto.",
};

function isValidNumber(val) {
  return /^-?\d+(\.\d+)?$/.test(val.trim());
}

function formatResult(n) {
  const s = String(n);
  if (s.includes(".") && s.split(".")[1].length > 10) {
    return parseFloat(n.toFixed(10));
  }
  return n;
}

export default function Calculadora() {
  const [build, setBuild] = useState("prototype");
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [op, setOp] = useState("add");
  const [intOnly, setIntOnly] = useState(false);
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");

  function handleBuildChange(e) {
    setBuild(e.target.value);
    setAnswer("");
    setError("");
  }

  function handleOpChange(e) {
    setOp(e.target.value);
    if (e.target.value === "concatenate") setIntOnly(false);
  }

  function calculate() {
    setAnswer("");
    setError("");

    // Concatenar: une como texto, orden correcto, sin validar números
    if (op === "concatenate") {
      setAnswer(String(num1) + String(num2));
      return;
    }

    // Validación de campos vacíos
    if (num1.trim() === "") {
      setError("Por favor ingrese el primer número.");
      return;
    }
    if (num2.trim() === "") {
      setError("Por favor ingrese el segundo número.");
      return;
    }

    // Validación numérica (acepta negativos y decimales)
    if (!isValidNumber(num1)) {
      setError("El primer valor no es un número válido.");
      return;
    }
    if (!isValidNumber(num2)) {
      setError("El segundo valor no es un número válido.");
      return;
    }

    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);
    let result;

    if (op === "add") {
      result = n1 + n2;
    } else if (op === "subtract") {
      result = n1 - n2;
    } else if (op === "multiply") {
      result = n1 * n2;
    } else if (op === "divide") {
      if (n2 === 0) {
        setError("Error: no es posible dividir entre cero.");
        return;
      }
      result = n1 / n2;
    }

    if (intOnly) {
      result = Math.trunc(result);
    } else {
      result = formatResult(result);
    }

    setAnswer(String(result));
  }

  function clearAll() {
    setNum1("");
    setNum2("");
    setOp("add");
    setIntOnly(false);
    setAnswer("");
    setError("");
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        <div style={styles.header}>
          <div style={styles.tag}>Construcción de Software 2026</div>
          <h1 style={styles.title}>Calculate</h1>
        </div>

        <div style={styles.divider} />

        {/* Selector de versión */}
        <div style={styles.buildRow}>
          <span style={styles.buildLabel}>Build</span>
          <select
            style={{ ...styles.select, marginTop: 0 }}
            value={build}
            onChange={handleBuildChange}
          >
            <option value="prototype">Prototype</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
          </select>
        </div>

        {/* Badge verde con la corrección aplicada */}
        <div style={styles.fixedBadge}>
          {correcciones[build]}
        </div>

        <label style={styles.label}>First number</label>
        <input
          style={styles.input}
          type="text"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          placeholder="ej: -3.5"
        />

        <label style={styles.label}>Second number</label>
        <input
          style={styles.input}
          type="text"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          placeholder="ej: 2"
        />

        <label style={styles.label}>Operation</label>
        <select style={styles.select} value={op} onChange={handleOpChange}>
          <option value="add">Add</option>
          <option value="subtract">Subtract</option>
          <option value="multiply">Multiply</option>
          <option value="divide">Divide</option>
          <option value="concatenate">Concatenate</option>
        </select>

        <button style={styles.btnCalc} onClick={calculate}>
          Calculate
        </button>

        <div style={styles.divider} />

        <label style={styles.label}>Answer</label>
        <input
          style={styles.answerInput}
          type="text"
          readOnly
          value={answer}
        />

        <div style={styles.error}>{error}</div>

        <div style={styles.checkRow}>
          <input
            type="checkbox"
            id="intOnly"
            checked={intOnly}
            disabled={op === "concatenate"}
            onChange={(e) => setIntOnly(e.target.checked)}
          />
          <label htmlFor="intOnly" style={styles.checkLabel}>
            Integers only
          </label>
        </div>

        <button style={styles.btnClear} onClick={clearAll}>
          Clear
        </button>

      </div>
    </div>
  );
}
