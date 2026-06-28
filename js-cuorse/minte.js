var sec = 0;
var min = 2;

var started = function () {
  var x = setInterval(function () {
    if (sec === 0) {
      min--;
      sec = 59;

    } else {
      sec--;
      document.getElementById("minte").innerHTML = min;
      document.getElementById("secend").innerHTML = sec;
    }
    if (min === 0 && sec === 0) {
      clearInterval(x);
    }
  }, 1000);
};
