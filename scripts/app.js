
document.addEventListener("DOMContentLoaded",()=>{

    const audioBtn = document.querySelector("#audionBtn");
    const videoBtn = document.querySelector("#videoBtn");
    const status = document.querySelector("#status");

    audioBtn.addEventListener("click",()=>{
        status.textContent = "Audio recording in Enabled";
    });
    videoBtn.addEventListener("click",()=>{
        status.textContent = "Video recording in Enabled";
    });
});