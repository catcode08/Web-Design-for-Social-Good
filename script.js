/* .js files add interaction to your website */
var displayScript = document.getElementById("scriptReturned");
var scriptBtn = document.getElementById("scriptBtn");

  

if(scriptBtn) {
  scriptBtn.addEventListener("click", generateScript);
}


function generateScript() {
  var victim = document.getElementById("victim").value;
  var bully = document.getElementById("bully").value;
  var actions = document.getElementById("actions").value;


displayScript.innerHTML = "Hi, " + victim + " I just wanted to check up on you because I had seen how " + bully + " had " + actions + ", and it must have felt uncomfortable, so I wanted to check to see if you were okay."
  
}



var factList = [

  "The most common places on a school campus where a student experiences bullying are a classroom (39%), a hallway or stairwell (37.5%), the cafeteria (25.1%), and outside on school grounds (24.4%).",
  "A national survey found that 28% of middle schools, 15% of high schools, and 10% of elementary schools reported the occurrence of bullying at school at least once a week. ",
  "As a result of bullying, students reported the most significant negative effects on their feelings about themselves (27.8%), their schoolwork (19.7%), relationships with family and friends (18.5%), and physical health (13.4%).",
   "About 37% of middle schools reported the occurrence of cyberbullying at least once a week, followed by 25% of high schools and 6% of elementary schools.",
  "41.3% of students who reported being bullied at school indicated that they think the bullying would happen again.",
  "Bullying can happen anywhere. It occurs in schools, workplaces, and even online. No environment is completely safe from bullying.",
  
];


var bullyingFact = document.getElementById("bullyingFact");
var factBtn = document.getElementById("factBtn");
var count = 0;

if (factBtn) {
  factBtn.addEventListener("click", displayFact)
}

function displayFact(){
  bullyingFact.innerHTML = factList[count];
  count++;

  if(count == factList.length) {
    count = 0;
  }
}
