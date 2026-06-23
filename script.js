// ===== VARIABLES =====

let selectedType = "";
let selectedOption = "";
let selectedDate = "";
let selectedTime = "";

const pages = document.querySelectorAll(".page");

function showPage(id){

    pages.forEach(page=>{
        page.classList.remove("active");
    });

    document.getElementById(id)
    .classList.add("active");
}

// ===== TYPEWRITER =====

const text =
"Hey ❤️ I made something special for you...";

let index = 0;

function typeWriter(){

    if(index < text.length){

        document.getElementById("typewriter")
        .innerHTML += text.charAt(index);

        index++;

        setTimeout(typeWriter,60);
    }
}

typeWriter();

// ===== START BUTTON =====

document.getElementById("startBtn")
.addEventListener("click",()=>{

    showPage("questionPage");

});

// ===== MUSIC =====

document.getElementById("musicBtn")
.addEventListener("click",()=>{

    const music =
    document.getElementById("bgMusic");

    music.play().catch(()=>{

        alert("Add a music.mp3 file ❤️");

    });

});

// ===== FLOATING HEARTS =====

const heartsContainer =
document.getElementById("hearts-container");

for(let i=0;i<60;i++){

    const heart =
    document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left =
    Math.random()*100 + "vw";

    heart.style.fontSize =
    (15 + Math.random()*25) + "px";

    heart.style.animationDuration =
    (5 + Math.random()*8) + "s";

    heart.style.animationDelay =
    Math.random()*5 + "s";

    heartsContainer.appendChild(heart);
}

// ===== NO BUTTON RUNS =====

const noBtn =
document.getElementById("noBtn");

const yesBtn =
document.getElementById("yesBtn");

let scale = 1;

noBtn.addEventListener("mouseover",()=>{

    const x =
    Math.random()*(window.innerWidth-150);

    const y =
    Math.random()*(window.innerHeight-100);

    noBtn.style.position="fixed";
    noBtn.style.left=x+"px";
    noBtn.style.top=y+"px";

    scale += 0.08;

    yesBtn.style.transform =
    `scale(${scale})`;

});

// ===== YES BUTTON =====

yesBtn.addEventListener("click",()=>{

    if(typeof confetti === "function"){

        confetti({

            particleCount:250,
            spread:180

        });

    }

    showPage("dateTypePage");

});

// ===== DATE TYPES =====

document.querySelectorAll(".optionCard")
.forEach(card=>{

    card.addEventListener("click",()=>{

        selectedType =
        card.dataset.type;

        const subTitle =
        document.getElementById("subTitle");

        const subOptions =
        document.getElementById("subOptions");

        const dreamDateBox =
        document.getElementById("dreamDateBox");

        const allNextBtn =
        document.getElementById("allNextBtn");

        subOptions.innerHTML="";

        dreamDateBox.style.display="none";
        allNextBtn.style.display="none";

        showPage("subPage");

        let options=[];

        if(selectedType==="Airbnb"){

            subTitle.innerHTML =
            "Choose Airbnb 🏡";

            options=[
                "🏊 Pool",
                "🌇 Terrace",
                "🎥 Projector",
                "🛁 Bathtub"
            ];
        }

        if(selectedType==="Clubbing"){

            subTitle.innerHTML =
            "Choose Clubbing 🎵";

            options=[
                "Prost",
                "Luft",
                "Tabula Rasa",
                "Something Else"
            ];
        }

        if(selectedType==="Cute Cafe"){

            subTitle.innerHTML =
            "Choose Cafe ☕";

            options=[
                "Babylon",
                "True Black",
                "Happy Yard",
                "Papaya",
                "Rooftop Cafe",
                "Choose Later"
            ];
        }

        if(selectedType==="Gaming"){

            subTitle.innerHTML =
            "Choose Gaming 🎮";

            options=[
                "Bowling",
                "Go Karting",
                "Escape Room",
                "Solve Murder",
                "Playzone",
                "Choose Later"
            ];
        }

        if(selectedType==="All Of Them"){

            subTitle.innerHTML =
            "Describe Your Dream Date ❤️";

            dreamDateBox.style.display =
            "block";

            allNextBtn.style.display =
            "inline-block";

            allNextBtn.onclick=()=>{

                selectedOption =
                dreamDateBox.value;

                showPage("datePage");

            };

            return;
        }

        options.forEach(option=>{

            const btn =
            document.createElement("button");

            btn.classList.add("timeBtn");

            btn.innerHTML = option;

            btn.onclick = ()=>{

                selectedOption =
                option;

                showPage("datePage");

            };

            subOptions.appendChild(btn);

        });

    });

});

// ===== DATE PICKER =====

const datePicker =
document.getElementById("datePicker");

const today =
new Date().toISOString().split("T")[0];

datePicker.min = today;

datePicker.max = "2026-08-31";

document.getElementById("dateNextBtn")
.addEventListener("click",()=>{

    if(datePicker.value===""){

        alert("Choose a date ❤️");
        return;
    }

    selectedDate =
    datePicker.value;

    showPage("timePage");

});

// ===== TIME =====

document.querySelectorAll(".timeBtn")
.forEach(btn=>{

    btn.addEventListener("click",()=>{

        selectedTime =
        btn.innerText;

        showPage("notePage");

    });

});

// ===== FINISH =====

document.getElementById("finishBtn")
.addEventListener("click",()=>{

    const note =
    document.getElementById("specialNote")
    .value;

    const summary =
    document.getElementById("summary");

    summary.innerHTML = `

    <p><b>💕 Date Type:</b> ${selectedType}</p>

    <p><b>📍 Choice:</b> ${selectedOption}</p>

    <p><b>📅 Date:</b> ${selectedDate}</p>

    <p><b>⏰ Time:</b> ${selectedTime}</p>

    <p><b>💌 Note:</b> ${note}</p>

    `;

    const chosen =
    new Date(selectedDate);

    const now =
    new Date();

    const diff =
    Math.ceil(
        (chosen-now)/(1000*60*60*24)
    );

    document.getElementById("countdown")
    .innerHTML =

    `❤️ Only ${diff} day(s) until our date ❤️`;

    showPage("finalPage");

});