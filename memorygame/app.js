
//const fruits = [
//
//"🍎", "🍎",
//    "🍌", "🍌",
//    "🍇", "🍇",
//    "🤩", "🤩",
//    "🤑", "🤑",
//    "🍍", "🍍",
//    "😂", "😂",
//    "🍒", "🍒"
//];
//
//const shuffled = [...fruits].sort(() => Math.random() - 0.5);
//
//shuffled.forEach((fruit) => {
//    const box = document.createElement("div");
//    box.classList = "item";
//    box.innerHTML = fruit; 
//    box.onclick = function(){
//this.classList.add("box-open");
//let openBoxes = document.querySelectorAll(".box-open");
//if(openBoxes.length === 2){
//setTimeout?(() => {
//if(openBoxes[0].innerHTML === openBoxes[1].innerHTML){
//
//}
//}, 600);
//}
//console.log(openBoxes);
//
//
//    }
// 
//
//
//    document.querySelector(".board").appendChild(box);
//
//});
const fruits = [
    "🍎", "🍎",
    "🍌", "🍌",
    "🍇", "🍇",
    "🍉", "🍉",
    "🍓", "🍓",
    "🍍", "🍍",
    "🥝", "🥝",
    "🍒", "🍒"
];

const shuffled = [...fruits].sort(() => Math.random() - 0.5);

shuffled.forEach((fruit) => {
    let box = document.createElement("div");
    box.classList = "item";
    box.innerHTML = fruit;

    box.onclick = function () {

        // Prevent clicking same box again
        if (this.classList.contains("box-open") ||
            this.classList.contains("box-match")) return;

        this.classList.add("box-open");

        let openBoxes = document.querySelectorAll(".box-open");

        if (openBoxes.length === 2) {

            setTimeout(() => {

                if (openBoxes[0].innerHTML === openBoxes[1].innerHTML) {

                    openBoxes[0].classList.add("box-match");
                    openBoxes[1].classList.add("box-match");

                    openBoxes[0].classList.remove("box-open");
                    openBoxes[1].classList.remove("box-open");

                    if (document.querySelectorAll(".box-match").length === shuffled.length) {
                        document.querySelector("h4").style.opacity = 1;
                    }

                } else {
                    openBoxes[0].classList.remove("box-open");
                    openBoxes[1].classList.remove("box-open");
                }

            }, 600);
        }
        console.l
    };

    document.querySelector(".board").appendChild(box);
});












