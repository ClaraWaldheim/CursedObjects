
//make "6" sides to the dice
//wrap in a function called makeRandom()
//style your project (not in this file, remember!)

//lamp = document.getElementById('lamp');

//lamp.addEventListener('click',function() {
//      if (lamp.style.opacity == "0"){
//        lamp.classList.remove("fadeout");
//        lamp.style.opacity = "1";
//      } else {
//        lamp.style.opacity = "0";
//        lamp.classList.add('fadeout');
//      }
//
//  });

const sound = new Audio('tempsound.mp4');
let recordswitch = 0;


ornament = document.getElementById('ornament');

ornament.addEventListener('click',function() {
 if (ornament.style.opacity == "0"){
        ornament.classList.remove("fadeout");
        ornament.style.opacity = "1";
        ornamenttext.style.opacity = "0";
      } else {
        ornament.style.opacity = "0";
        ornament.classList.add('fadeout');
        ornamenttext.style.opacity = "1";

      }

  });  

Gorilla = document.getElementById('Gorilla');
Gorillatext = document.getElementById('Gorillatext');

Gorilla.addEventListener('click',function() {
 if (Gorilla.style.opacity == "0"){
        Gorilla.classList.remove("fadeout");
        Gorilla.style.opacity = "1";
        Gorillatext.style.opacity = "0";
      } else {
        Gorilla.style.opacity = "0";
        Gorilla.classList.add('fadeout');
        Gorillatext.style.opacity = "1";
      }

  });  

collectable = document.getElementById('collectable');

collectable.addEventListener('click',function() {
 if (collectable.style.opacity == "0"){
        collectable.classList.remove("fadeout");
        collectable.style.opacity = "1";
        collectabletext.style.opacity = "0";
      } else {
        collectable.style.opacity = "0";
        collectable.classList.add('fadeout');
        collectabletext.style.opacity = "1";
      }
  });  

earrings = document.getElementById('earrings');

earrings.addEventListener('click',function() {
 if (earrings.style.opacity == "0"){
        earrings.classList.remove("fadeout");
        earrings.style.opacity = "1";
        earringstext.style.opacity = "0";
      } else {
        earrings.style.opacity = "0";
        earrings.classList.add('fadeout');
        earringstext.style.opacity = "1";
      }
  });  

  cup.addEventListener('click',function() {
 if (cup.style.opacity == "0"){
        cup.classList.remove("fadeout");
        cup.style.opacity = "1";
        cuptext.style.opacity = "0";
      } else {
        cup.style.opacity = "0";
        cup.classList.add('fadeout');
        cuptext.style.opacity = "1";
      }
  });  

    book.addEventListener('click',function() {
 if (book.style.opacity == "0"){
        book.classList.remove("fadeout");
        book.style.opacity = "1";
        booktext.style.opacity = "0";
      } else {
        book.style.opacity = "0";
        book.classList.add('fadeout');
        booktext.style.opacity = "1";
      }
  });  

      necklace.addEventListener('click',function() {
 if (necklace.style.opacity == "0"){
        necklace.classList.remove("fadeout");
        necklace.style.opacity = "1";
        necklacetext.style.opacity = "0";
      } else {
        necklace.style.opacity = "0";
        necklace.classList.add('fadeout');
        necklacetext.style.opacity = "1";
      }
  });  

      pen.addEventListener('click',function() {
 if (pen.style.opacity == "0"){
        pen.classList.remove("fadeout");
        pen.style.opacity = "1";
        pentext.style.opacity = "0";
      } else {
        pen.style.opacity = "0";
        pen.classList.add('fadeout');
        pentext.style.opacity = "1";
      }
  });  

        rat.addEventListener('click',function() {
 if (rat.style.opacity == "0"){
        rat.classList.remove("fadeout");
        rat.style.opacity = "1";
        rattext.style.opacity = "0";
      } else {
        rat.style.opacity = "0";
        rat.classList.add('fadeout');
        rattext.style.opacity = "1";
      }
  });  

  

          scooper.addEventListener('click',function() {
 if (scooper.style.opacity == "0"){
        scooper.classList.remove("fadeout");
        scooper.style.opacity = "1";
        scoopertext.style.opacity = "0";
      } else {
        scooper.style.opacity = "0";
        scooper.classList.add('fadeout');
        scoopertext.style.opacity = "1";
      }
  });  


          record.addEventListener('click',function() {
 if (recordswitch == 1){
        record.src = "recordstill.png";
        sound.pause();
        recordswitch = 0
      } else {
        record.src = "recordplaying.gif";
        sound.play();
        recordswitch = 1;
      }
  });  

  
switchimg = document.getElementById('switch');

switchimg.addEventListener('click',
  function() {
    if (document.body.classList.contains('night')) {
      document.body.classList.remove("night");
      switchimg.src = "switchon.png";
    } else {
      document.body.classList.add("night");
      switchimg.src = "switchoff.png";
    }
  }
);


