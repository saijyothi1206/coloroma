let area = document.getElementById('area')

function changeBgColor(color){
    area.style.background = "none"
    area.style.backgroundColor = color
}

function changeTextColor(color){
    area.style.color = color
}

function changeFont(name){
   area.style.fontFamily = name
}

function changeBgImage(bgname){
    area.style.background = `url('${bgname}')`
}

// ✅ Download div as image
function download(){
    html2canvas(document.querySelector("#area")).then(canvas => {
        const image = canvas.toDataURL("image/png")
        const link = document.createElement('a')
        link.href = image
        link.download = "coloroma.png"
        link.click()
    });
}
