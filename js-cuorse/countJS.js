var cuont = 0;
var see;

var cook = function () {
  cuont = Cookies.get("cuont")
  document.getElementById("counter").innerHTML = cuont;

};
var start = function () {
  see = setInterval(function () {
    cuont++;
    document.getElementById("counter").innerHTML = cuont;
    document.getElementById("start").disabled = true;
    document.getElementById("pass").disabled = false;
    document.cookie = cuont;
  }, 1000);
};
var pass = function () {
  clearInterval(see);
  document.getElementById("start").disabled = false;
  document.getElementById("pass").disabled = true;
};
