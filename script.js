const snowContainer =
document.getElementById("snow-container");

const snowToggle =
document.getElementById("snowToggle");

let snowEnabled =
localStorage.getItem("snowEnabled");

if(snowEnabled === null){
    snowEnabled = true;
}else{
    snowEnabled =
    snowEnabled === "true";
}

updateButton();

function createSnowflake(){

    if(!snowEnabled) return;

    const snowflake =
    document.createElement("div");

    snowflake.classList.add("snowflake");

    snowflake.innerHTML = "❄";

    snowflake.style.left =
    Math.random() * window.innerWidth + "px";

    snowflake.style.fontSize =
    (10 + Math.random() * 25) + "px";

    snowflake.style.opacity =
    (0.5 + Math.random() * 0.5);

    snowflake.style.animationDuration =
    (4 + Math.random() * 6) + "s";

    snowContainer.appendChild(snowflake);

    snowflake.addEventListener(
        "animationend",
        () => snowflake.remove()
    );
}

setInterval(createSnowflake, 100);

snowToggle.addEventListener(
    "click",
    () => {

        snowEnabled = !snowEnabled;

        localStorage.setItem(
            "snowEnabled",
            snowEnabled
        );

        updateButton();
    }
);

function updateButton(){

    if(snowEnabled){

        snowToggle.innerHTML =
        "❄️ Schnee AUS";

    }else{

        snowToggle.innerHTML =
        "❄️ Schnee AN";
    }
}