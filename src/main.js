import { h } from "./utils/h.js";
import { App } from "./App.js";

if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
}

const rootEl = document.getElementById("root");
const root = window.ReactDOM.createRoot(rootEl);
root.render(h(App));
