const initDiapo = () => {
    console.log("initDiapo");
    const images = [
        "./assets/img/photo1.jpg",
        "./assets/img/photo2.jpg",
        "./assets/img/photo3.jpg",
        "./assets/img/photo4.jpg"
    ]
    const diapo = document.getElementById("diapo");
    const imgDiapo = document.querySelector("#diapo>img");
    let currentImg = 0;
    let mvtCss = "";
    let scale = 100;
    let scaleMax = 150;

    const mc2 = new Hammer.Manager(diapo);
    const pinch = new Hammer.Pinch();
    mc2.add(pinch);
    mc2.on("pinch", (event) => {
        console.log(event);
        if (event.additionnalEvent === "pinchout") {
            if (scale < scaleMax) {
                scale += 1;
            }
        } else if (event.additionnalEvent === "pinchin") {
            if (scale > 100) {
                scale -= 1;
            }
        }
        imgDiapo.Style.transform = `scale(${scale}%)`
    })
    const mc = new Hammer(diapo);
    mc.on('swipeleft swiperight pinch', (event) => {
        console.log(event);
        // une premiere condition pour detecter le geste de mon user
        if (event.type === "swipeleft") {
            mvtCss = "moveleft";
            // une seconde position pour gerer le currentImg qui
            // va gerer le src de mon image à venir
            if (currentImg === images.length - 1) {
                currentImg = 0;
            } else {
                currentImg++;
            }
        } else if (event.type === "swiperight") {
            mvtCss = "moveright";
            // a l'inverse
            if (currentImg === 0) {
                currentImg = images.length - 1;
            } else {
                currentImg--;
            }
        }

        imgDiapo.src = images[currentImg];

    })
}
export { initDiapo }