

  const display = document.getElementById("display");


  let currentInput = "";

 
  function updateDisplay(text) {
    display.textContent = text || "0";
  }

  function buttonClick(value) {
    if (value === "C") {
      
      currentInput = "";
      updateDisplay("");
    } else if (value === "=") {
    
      try {
        currentInput = eval(currentInput); // eval does the math
        updateDisplay(currentInput);
      } catch {
        updateDisplay("Error");
        currentInput = "";
      }
    } else {
      // Add the button value 
      currentInput += value;
      updateDisplay(currentInput);
    }
  }

 
  const buttons = document.querySelectorAll("button");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttonClick(btn.textContent);
    });
  });
  

  // Bonus: Keyboard support


  document.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      buttonClick("=");
    } else if (event.key === "Backspace") {
      currentInput = currentInput.slice(0, -1);
      updateDisplay(currentInput);
    } else {
      const validKeys = "0123456789+-*/.";
      if (validKeys.includes(event.key)) {
        buttonClick(event.key);
      }
    }
  });


