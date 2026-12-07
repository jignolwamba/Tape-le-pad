const lecture = document.querySelector("#lecture");
const $pads = document.querySelectorAll(".pad");

$pads.forEach((pad) => {
  pad.addEventListener("click", (e) => {
    console.log("clicked");
    const elemencliked = e.currentTarget;
    const SoundType = elemencliked.getAttribute("data-son");
    const soundName = "Son" + "-" + SoundType;
    const audioElement = document.getElementById(soundName);
    audioElement.play();
  });
});
