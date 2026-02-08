const btn = document.getElementById('playBtn')
const video = document.getElementById('video')
const replayBtn = document.getElementById('replayBtn')

    btn.addEventListener("click", () => {
      video.style.display = "block";
      video.play();       
      btn.style.display = "none";  
      replayBtn.style.display = "block"
    });

    replayBtn.addEventListener("click", () => {
        video.play()
    })