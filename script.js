const generate = document.getElementsByClassName("generate")[0];
const textarea = document.getElementsByClassName("textarea")[0];
const div = document.getElementsByClassName("texts");
const input = document.getElementsByTagName("input")[0];
const arr = [
    "Learning to code sharpens logical thinking and improves problem solving skills over time.",
    "Consistency in practice matters more than motivation when mastering any technical skill.",
    "Small daily improvements often lead to significant long term results in learning.",
    "Debugging teaches patience, attention to detail, and the importance of understanding fundamentals.",
    "Technology evolves quickly, but strong basics remain valuable across all programming languages.",
    "Reading error messages carefully usually reveals the solution faster than guessing randomly.",
    "Writing clean code helps others understand your logic and helps you later too.",
    "Mistakes are unavoidable in learning, but repeating them without reflection slows progress.",
    "Breaking complex problems into smaller parts makes them easier to understand and solve.",
    "Curiosity drives innovation and pushes learners to explore concepts beyond their syllabus.",
    "Good documentation saves time and reduces confusion for both beginners and professionals.",
    "Experimenting with code builds intuition that theoretical study alone cannot provide.",
    "Time management is critical when balancing academics, coding practice, and personal life.",
    "Understanding why code works is more important than memorizing syntax blindly.",
    "Real world projects expose gaps in knowledge that tutorials often hide.",
    "Asking precise questions leads to clearer answers and faster learning outcomes.",
    "Discipline beats talent when progress depends on sustained effort over months.",
    "Refactoring improves code quality without changing functionality or breaking behavior.",
    "Learning fundamentals early prevents frustration when tackling advanced programming concepts.",
    "Progress feels slow until one day everything suddenly starts making sense."
];

generate.addEventListener('click', afterclick);

function afterclick() {

    textarea.innerHTML = "";
    textarea.style.color = "white";

    let rand = Math.floor(Math.random() * arr.length);
    const accuracy = document.getElementsByClassName("acc")[0];
    const wpm = document.getElementsByClassName("WPM")[0];
    let acc = 0;
    let start = true

    for (let i = 0; i < arr[rand].length; i++) {

        textarea.insertAdjacentHTML(
            "beforeend",
            `<div class="${i} texts">${arr[rand][i]}</div>`
        );
    };

    input.addEventListener("input", () => {
        if (start) {
            let x = Date.now() / 1000
            sessionStorage.setItem("x", x)
            start = false
        }

        const lastChar = input.value.at(-1);

        if (lastChar == div[input.value.length - 1].textContent) {
            div[input.value.length - 1].style.color = "green";
            acc++
            
        } else if (lastChar != div[input.value.length - 1].textContent) {
            div[input.value.length - 1].style.color = "red";

        };

        input.addEventListener("keydown", (event) => {
            if (event.key == "Backspace") {

                div[input.value.length - 1].style.color = "white";
            };
        });

        
        if (input.value.length == div.length) {
            
            let acc_per = 100 * (acc/div.length);
            
            if (acc_per > 100) {
                acc_per = 100;
            };
            
            accuracy.textContent = `Acurracy ${acc_per.toFixed(1)}%`
            
            let y = Date.now() / 1000
            
            x = sessionStorage.getItem("x")

            let words = arr[rand].split(" ").length

            wpm.textContent = `WPM ${Math.floor(((words/(y - x)) * 60))}`

            start = true

            setTimeout(()=>{
                afterclick();
            }, 100);

            input.value = "";
        };


    });

};


