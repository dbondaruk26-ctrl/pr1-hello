const NAME = "Максим";
console.log(`Hello ${NAME}`);

if (typeof document !== "undefined") {
  document.addEventListener("keydown", () => {
    alert(`Hello ${NAME}`);
  });
}
