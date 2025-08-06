async function getAdvice() {
  try {
    const response = await fetch('https://api.adviceslip.com/advice');
    const data = await response.json();
    document.getElementById('advice').textContent = `"${data.slip.advice}"`;
  } catch (error) {
    document.getElementById('advice').textContent = "Oops! Couldn't fetch advice.";
    console.error(error);
  }
}
