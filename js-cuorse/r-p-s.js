const r = "rock",
  p = "paper",
  s = "sicsser";
  let cpu , user
  let scoreYOU = 0 , scoreCPU = 0

  const setR = () => {
    user = r ;
    document.getElementById("you").innerHTML = r;
  }
   const setP = () => {
    user = p ;
    document.getElementById("you").innerHTML = p;
  }
   const setS = () => {
    user = s ;
    document.getElementById("you").innerHTML = s;
  }
  const war = () => {
    const chose = ["rock" , "paper" , "sicsser"]
    const x = Math.floor(Math.random () * chose.length)
    cpu = chose[x]
    document.getElementById("cpu").innerHTML = cpu;
  if ((cpu == p && user == r) || (cpu == s && user == p) || (cpu == r && user == s)){
    document.getElementById("answer").innerHTML = "cpu win !!!!";
    scoreCPU++
    document.getElementById("scoreCPU").innerHTML = scoreCPU;
  }else if ((cpu == r && user == p) || (cpu == p && user == s) || (cpu == s && user == r)){
    document.getElementById("answer").innerHTML = "user win !!!!";
    scoreYOU++
    document.getElementById("scoreYOU").innerHTML = scoreYOU;
  }else {
   document.getElementById("answer").innerHTML = "drow .-. ";
  }
}