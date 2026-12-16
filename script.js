const clock = document.getElementById("clock");

function showTime() {
  clock.textContent = new Date().toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  });
}

showTime();
setInterval(showTime, 1000);
const watcher = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        watcher.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach(function (item) {
  watcher.observe(item);
});

const copyButton = document.getElementById("copy-email");

copyButton.addEventListener("click", async function () {
  try {
    await navigator.clipboard.writeText("work.shan@outlook.com");
    copyButton.textContent = "Copied";
  } catch (error) {
    copyButton.textContent = "Copy it from the address above";
  }

  setTimeout(function () {
    copyButton.textContent = "Copy email";
  }, 2000);
});