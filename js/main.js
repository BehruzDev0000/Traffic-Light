let elRedLight = document.querySelector(".red-light");
let elYellowLight = document.querySelector(".yellow-light");
let elGreenLight = document.querySelector(".green-light");

let trafficLightTime = {
  red: 5,
  yellow: 2,
  green: 5,
};

function reset() {
  elRedLight.classList.remove("bg-[#ff0606]");
  elRedLight.classList.add("bg-[#3d3333]");

  elYellowLight.classList.remove("bg-yellow-400");
  elYellowLight.classList.add("bg-[#3d3333]");

  elGreenLight.classList.remove("bg-green-500");
  elGreenLight.classList.add("bg-[#3d3333]");
}

function trafficLight({ red, yellow }) {
  reset();

  elRedLight.classList.remove("bg-[#3d3333]");
  elRedLight.classList.add("bg-[#ff0606]");

  setTimeout(() => {
    reset();
    elYellowLight.classList.remove("bg-[#3d3333]");
    elYellowLight.classList.add("bg-yellow-400");

    setTimeout(() => {
      reset();
      elGreenLight.classList.remove("bg-[#3d3333]");
      elGreenLight.classList.add("bg-green-500");
    }, yellow * 1000);
  }, red * 1000);
}

trafficLight(trafficLightTime);

let totalTime =
  ((trafficLightTime.red + trafficLightTime.yellow + trafficLightTime.green) * 1000);

setInterval(() => {
  trafficLight(trafficLightTime);
}, totalTime);
