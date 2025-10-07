console.log('#9. JavaScript homework example file');

function handleButtonClick(buttonId, message) {
  const button = document.getElementById(buttonId);
  if (button) {
    button.addEventListener('click', () => console.log(message));
  } else {
    console.warn(`Button with ID "${buttonId}" not found.`);
  }
}

function trackMousePosition() {
  document.addEventListener('mousemove', (event) => {
    const x = event.clientX;
    const y = event.clientY;
    console.log(`Mouse X: ${x}, Mouse Y: ${y}`);
  });
}

function setupEventDelegation(selector) {
  const list = document.querySelector(selector);
  if (list) {
    list.addEventListener('click', (event) => {
      if (event.target.tagName === 'LI') {
        const text = event.target.textContent.trim();
        console.log(`Item clicked: ${text}`);
      }
    });
  } else {
    console.warn(`List with selector "${selector}" not found.`);
  }
}

export { handleButtonClick, trackMousePosition, setupEventDelegation };

handleButtonClick('myButton', 'Button clicked!');
setupEventDelegation('#testList');
trackMousePosition();
