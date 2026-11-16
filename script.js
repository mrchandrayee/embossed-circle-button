const effects = [
  {
    number: 6, name: "Electric Pulse", icon: "⚡",
    code: `/* ELECTRIC PULSE */
.effect-6::before,
.effect-6::after {
  content: "";
  position: absolute;
  inset: -8px;
  border-radius: 50%;
  border: 3px solid #596579;
  opacity: 0;
}
.effect-6:hover::before {
  opacity: 1;
  animation: electricPulse 1s ease-out infinite;
}
@keyframes electricPulse {
  0% { transform: scale(.88); opacity: .8; }
  100% { transform: scale(1.28); opacity: 0; }
}`
  },
  {
    number: 7, name: "Orbit Ring", icon: "◉",
    code: `/* ORBIT RING */
.effect-7::before {
  content: "";
  position: absolute;
  inset: -15px;
  border-radius: 50%;
  border: 3px dashed #596579;
  opacity: 0;
}
.effect-7:hover::before {
  opacity: 1;
  animation: orbitRing 2s linear infinite;
}
@keyframes orbitRing {
  to { transform: rotate(360deg); }
}`
  },
  {
    number: 8, name: "Ripple Wave", icon: "≈",
    code: `/* RIPPLE WAVE */
.effect-8::before,
.effect-8::after {
  content: "";
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 3px solid #596579;
  opacity: 0;
}
.effect-8:hover::before {
  animation: rippleWave 1.5s ease-out infinite;
}
.effect-8:hover::after {
  animation: rippleWave 1.5s ease-out infinite;
  animation-delay: .7s;
}`
  },
  {
    number: 9, name: "Magnetic Glow", icon: "✦",
    code: `/* MAGNETIC GLOW */
.effect-9 {
  transition: transform .25s ease,
              box-shadow .25s ease;
}
.effect-9:hover {
  transform: translateY(-7px) scale(1.08);
  box-shadow:
    0 0 12px rgba(89,101,121,.25),
    0 0 30px rgba(89,101,121,.20),
    18px 18px 35px #b9c1cc,
    -18px -18px 35px #ffffff;
}
.effect-9:hover span {
  transform: rotate(18deg) scale(1.18);
}`
  },
  {
    number: 10, name: "Rotating Gradient", icon: "◌",
    code: `/* ROTATING GRADIENT */
.effect-10 {
  isolation: isolate;
}
.effect-10::before {
  content: "";
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  background: conic-gradient(
    from 0deg, #596579, #ffffff,
    #aeb7c4, #596579
  );
  opacity: 0;
  z-index: -2;
}
.effect-10:hover::before {
  opacity: 1;
  animation: rotatingGradient 2s linear infinite;
}
@keyframes rotatingGradient {
  to { transform: rotate(360deg); }
}`
  }
];

let current = 0;
const demoButton = document.querySelector("#demoButton");
const effectName = document.querySelector("#effectName");
const buttonIcon = document.querySelector("#buttonIcon");
const counter = document.querySelector("#counter");
const cssCode = document.querySelector("#cssCode");

function renderEffect() {
  const effect = effects[current];
  demoButton.className = `demo-button effect-${effect.number}`;
  demoButton.setAttribute("aria-label", `Preview ${effect.name}`);
  effectName.textContent = effect.name;
  buttonIcon.textContent = effect.icon;
  counter.textContent = `${String(effect.number).padStart(2, "0")} / 10`;
  cssCode.textContent = effect.code;
}

function move(direction) {
  current = (current + direction + effects.length) % effects.length;
  renderEffect();
}

document.querySelector("#previous").addEventListener("click", () => move(-1));
document.querySelector("#next").addEventListener("click", () => move(1));

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") move(-1);
  if (event.key === "ArrowRight") move(1);
});

demoButton.addEventListener("click", () => {
  demoButton.classList.remove("clicked");
  void demoButton.offsetWidth;
  demoButton.classList.add("clicked");
  window.setTimeout(() => demoButton.classList.remove("clicked"), 450);
});

renderEffect();
