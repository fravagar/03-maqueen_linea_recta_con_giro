function giro_180 () {
    basic.showArrow(ArrowNames.West)
    maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CW, 100)
    basic.pause(1450)
    maqueen.motorStop(maqueen.Motors.M1)
}
function linea_recta () {
    basic.showArrow(ArrowNames.South)
    maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CW, 255)
    basic.pause(1000)
    maqueen.motorStop(maqueen.Motors.All)
}
basic.forever(function () {
    linea_recta()
    giro_180()
    basic.pause(500)
})
