const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.08 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

const copyBtn = document.getElementById("copyEmailBtn");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("mansoortariq222@gmail.com");
      copyBtn.textContent = "Copied! mansoortariq222@gmail.com";
      setTimeout(() => {
        copyBtn.textContent = "Copy mansoortariq222@gmail.com";
      }, 2200);
    } catch {
      window.location.href = "mailto:mansoortariq222@gmail.com";
    }
  });
}
