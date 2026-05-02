let array = [0, 0, 0, 0, 0, 0, 0, 0, 0];
let tabi = document.getElementsByClassName("tab");
let playerDisplay = document.getElementById("player-score");
let aiDisplay = document.getElementById("ai-score");
let play = 0;
let ai = 0
function tab(number) {
  let num = number;
  if (
    tabi[num].innerHTML === ""
  ) {
    tabi[num].innerHTML = "<i>X</i>";
    array[num] = 1;
    if(winner(array, 1)) return;

    for (let i = 0; i < 50; i++) {
      let mathRan = Math.floor(Math.random() * tabi.length);

      if (tabi[mathRan].textContent === "") {
        tabi[mathRan].innerHTML = "<i>O</i>";
        array[mathRan] = 2;
        winner(array, 2);
        break;
      }
    }
  }
}
function winner(win, p) {
  if (
    (win[0] === p && win[3] === p && win[6] === p) ||
    (win[1] === p && win[4] === p && win[7] === p) ||
    (win[2] === p && win[5] === p && win[8] === p) ||
    (win[0] === p && win[1] === p && win[2] === p) ||
    (win[3] === p && win[4] === p && win[5] === p) ||
    (win[6] === p && win[7] === p && win[8] === p) ||
    (win[0] === p && win[4] === p && win[8] === p) ||
    (win[2] === p && win[4] === p && win[6] === p)
  ) {
    let message = p === 1 ? "Player win!" : "AI win!";
		confirm(message);
		if(p === 1){
			play++
			playerDisplay.textContent = play;
		}else{
			ai++
			aiDisplay.textContent = ai;
		}
    for (let i = 0; i < tabi.length; i++) {
      tabi[i].innerHTML = "";
      array[i] = 0;
    }
		return true;
  }
	return false;
}
