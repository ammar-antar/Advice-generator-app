const btn = document.getElementById("dice-btn");
const numEl = document.getElementById("advice-number");
const textEl = document.getElementById("advice-text");
if (window.localStorage.getItem("advice")) {
  const savedData = JSON.parse(window.localStorage.getItem("advice"));
  if (savedData) {
    const { id, advice } = savedData;
    numEl.textContent = `ADVICE #${id}`;
    textEl.textContent = `"${advice}"`;
  }
}
async function fetchAdvice() {
  btn.disabled = true;
  try {
    const res = await fetch("https://api.adviceslip.com/advice", {
      cache: "no-store",
    });
      const data = await res.json();
      console.log(data);
      
    const { id, advice } = data.slip;
    numEl.textContent = `ADVICE #${id}`;
    window.localStorage.setItem("advice", JSON.stringify({ id, advice }));
    textEl.textContent = `"${advice}"`;
    textEl.classList.remove("fade-in");
    void textEl.offsetWidth;
    textEl.classList.add("fade-in");
    numEl.classList.remove("fade-in");
    void numEl.offsetWidth;
    numEl.classList.add("fade-in");
  } catch (e) {
    textEl.textContent = '"Could not fetch advice. Please try again."';
  } finally {
    btn.disabled = false;
  }
}

btn.addEventListener("click", fetchAdvice);
