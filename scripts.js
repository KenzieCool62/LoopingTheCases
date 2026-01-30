
let element
let frame = document.getElementById("Frame")

let fourFrame = document.createElement("div")
let fourSlide = document.createElement("img")
fourSlide.src = "images/conan_1.webp"

let tb = document.getElementById("trect")
let bb = document.getElementById("brect")

let caseBG = document.createElement("img")
caseBG.src = "images/case1.webp"

let conan

let mainCounter = 0
let placement = -160


function placeConan(img, plc) {
    fourSlide.remove()
    fourSlide = document.createElement("img")
    fourSlide.src = "images/conan_" + img +".webp"
    fourSlide.style.left = plc + "px"
    fourFrame.style.left = plc - 30 + "px"
    fourSlide.className = "sprite"
    frame.appendChild(fourSlide)
}


function start() {

  document.getElementById("playbtn").style.display="none"

  let audio = new Audio()
  audio.src = "audio/loopingtherooms.mp3"
  audio.volume = 0.3
  audio.currentTime = 38.14
  audio.play()

  

    let slideCounter = 0 
  const mainInterval = setInterval(function() {
  mainCounter++
  if (mainCounter >= 0 && mainCounter <= 1500 && mainCounter % 85 == 0) {
    slideCounter++
    tb.id = "top-rect"
    bb.id = "bot-rect"
    placement += 70
    element = document.createElement("img")
    element.className = "sprite"
    if (slideCounter >= 1 && slideCounter < 5) {
      element.src = "images/conan_1.webp"
    } else if (slideCounter >= 5 && slideCounter < 9) {
      element.src = "images/conan_2.webp"
    } else if (slideCounter >= 9 && slideCounter < 13) {
      element.src = "images/conan_3.webp"
    } else if (slideCounter >= 13 && slideCounter < 17) {
      element.src = "images/conan_4.webp"
    } else if (sildeCounter >= 17){element.remove()}

    if (mainCounter == 1000000) {
      console.log("Stop")
      clearInterval(mainInterval)
    }
    element.style.left = placement + "px"
    frame.appendChild(element);

    console.log("summon")
  }

      if (mainCounter == 1590) {
        slideCounter = 0
        frame.appendChild(fourFrame)
        fourFrame.id = "fsBG"
        frame.appendChild(fourSlide)
        fourSlide.id = "fourSlide"
        fourSlide.style.left = "-140px"
        fourFrame.style.left = "0px"
      }

    if (mainCounter >= 1590 && mainCounter <= 3030 && mainCounter % 90 == 0) {
        slideCounter ++
        if (slideCounter == 1 || slideCounter == 5 || slideCounter == 9 || slideCounter == 13) {
            placeConan(1, 30)
        } else if (slideCounter == 2 || slideCounter == 6 || slideCounter == 10 || slideCounter == 14) {
            placeConan(2, 310)
        } else if (slideCounter == 3 || slideCounter == 7 || slideCounter == 11 || slideCounter == 15) {
            placeConan(3, 590)
        } else if (slideCounter == 4 || slideCounter == 8 || slideCounter == 12 || slideCounter == 16) {
            placeConan(4, 870)
        }
        
        
    } else if (mainCounter == 3020) {
        frame.style.backgroundImage = "none"
        fourSlide.remove()
        fourFrame.remove()
        while (frame.firstChild) {
            frame.removeChild(frame.firstChild);
        }

        conan = document.createElement("img")
                conan.src = "images/conan_5.webp"
                conan.className = "sprite2"
                conan.style.left = "440px"
                conan.style.bottom = "5px"
                frame.appendChild(conan)
        
        frame.appendChild(caseBG)
        caseBG.className = "casebg"
        slideCounter = 0
    }

      if (mainCounter >= 3030 && mainCounter <= 6060 && mainCounter % 90 == 0) {
        slideCounter ++
        console.log(mainCounter)
        console.log(slideCounter)
        if (slideCounter == 1 || slideCounter == 5 || slideCounter == 9 || slideCounter == 13 || slideCounter == 21 || slideCounter == 25 || slideCounter == 29 || slideCounter == 31) {
            caseBG.src = "images/case1.webp"
        } else if (slideCounter == 2 || slideCounter == 6 || slideCounter == 10 || slideCounter == 14 || slideCounter == 19 ||                              slideCounter == 22 || slideCounter == 26 || slideCounter == 30 || slideCounter == 33) {
            caseBG.src = "images/case2.webp"
        } else if (slideCounter == 3 || slideCounter == 7 || slideCounter == 11 || slideCounter == 17 || slideCounter == 20 ||                              slideCounter == 23 || slideCounter == 27 || slideCounter == 32) {
            caseBG.src = "images/case3.webp"
        } else if (slideCounter == 4 || slideCounter == 8 || slideCounter == 12 || slideCounter == 18 ||                                   slideCounter == 24 || slideCounter == 28) {
            caseBG.src = "images/case4.webp"
        } else if (slideCounter == 15) {
            caseBG.src = "images/keyhole.webp"
            console.log("conannn")
        } else if (slideCounter == 16) {
            frame.removeChild(conan)
        }

          if (slideCounter == 18) {
            fourFrame = document.createElement("div")
            fourSlide = document.createElement("img")
            frame.appendChild(fourFrame)
            fourFrame.id = "fsBG"
            frame.appendChild(fourSlide)
            fourSlide.id = "fourSlide"
          }
        
          
        if (slideCounter == 18 || slideCounter == 22 || slideCounter == 26 || slideCounter == 30) {
            placeConan(1, 30)
        } else if (slideCounter == 19 || slideCounter == 23 || slideCounter == 27 || slideCounter == 31) {
            placeConan(2, 310)
        } else if (slideCounter == 20 || slideCounter == 24 || slideCounter == 28 || slideCounter == 32) {
            placeConan(3, 590)
        } else if (slideCounter == 21 || slideCounter == 25 || slideCounter == 29 || slideCounter == 33) {
            placeConan(4, 870)
        }
        
        
    } else if (mainCounter > 6060) {
        fourSlide.remove()
        fourFrame.remove()
        caseBG.remove()
    }
      

}, 1)
}

