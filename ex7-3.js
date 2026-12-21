function bmi() {
  var height = document.getElementById('height').value;
  var weight = document.getElementById('weight').value;

  height = height / 100;

  alert(weight / (height * height));
}

