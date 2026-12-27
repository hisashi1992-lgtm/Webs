// One world unit is one metre. Exterior dimensions exclude mirrors/antennas.
// Keep these separate from the old procedural drawing lengths, whose offsets
// define panel seams, texture coordinates, and retractable-headlight hinges.
// L/W/H/WB/front track/rear track in mm, front and rear tyre [mm, aspect %, in].
const factory=[
 // 1986 Trueno GT Apex, Toyota Automobile Museum + period catalogue;
 // retain the car's period 14-inch racing wheels (185/60 R14).
 [4215,1625,1335,2400,1355,1350,[185,60,14],null,4.22],
 // 1999 FD3S Type R, Toyota Gazoo catalogue and Mazda sales brochure.
 [4285,1760,1230,2425,1460,1460,[225,50,16],null,4.34],
 // 1990 FC3S GT-X, Toyota Gazoo catalogue.
 [4335,1690,1270,2430,1450,1440,[205,55,16],null,4.34],
 // 2000 BNR34 V-spec II, Nissan Heritage Collection #280.
 [4600,1780,1360,2665,1480,1490,[245,40,18],null,4.58],
 // 1997 EK9, Honda Civic Type R factbook.
 [4180,1695,1360,2620,1480,1480,[195,55,15],null,4.08],
 // 1990 NA1, Honda NSX factbook; staggered stock tyres.
 [4430,1810,1170,2530,1510,1530,[205,50,15],[225,50,16],4.44],
 // 1984 SA22C Savanna Turbo, period specification (Le Volant).
 [4320,1670,1265,2420,1420,1400,[205,60,14],null,4.24],
 // 1989 BNR32, Nissan Heritage Collection.
 [4545,1755,1340,2615,1480,1480,[225,50,16],null,4.54],
 // 1999 GC8 WRX STI VI, Subaru catalogue.
 [4350,1690,1405,2520,1470,1460,[205,50,16],null,4.35],
 // 1999 CP9A GSR, Mitsubishi Evo VI technical information manual.
 [4350,1770,1415,2510,1510,1505,[225,45,17],null,4.35],
 // 2017 R35 Premium, Nissan owner's manual and press kit.
 [4710,1895,1370,2780,1590,1600,[255,40,20],[285,35,20],4.71],
 // 2017 D20N 1.5 Advance, Perodua's pre-facelift brochure.
 [3895,1735,1515,2500,1475,1465,[185,55,15],null,3.895]
]
function tyre([width,aspect,inch]){
 const radius=inch*.0127+width*aspect/100000
 // The visible metal flange extends slightly beyond the nominal bead seat.
 return {tyre:width/1000,rim:inch*.0127+.006,radius}
}
export const dimensions=factory.map(([length,width,height,wheelbase,front,rear,ft,rt,modelLength])=>({
 length:length/1000,width:width/1000,height:height/1000,wheelbase:wheelbase/1000,
 tracks:[front/1000,rear/1000],tyres:[tyre(ft),tyre(rt??ft)],modelLength
}))
// Fixed framing envelope for the garage, including protruding mirrors and
// the Myvi antenna. Never fit individual cars to the available pixels.
export const garageEnvelope={length:4.71,width:2.24,height:1.57}
export const dimensionLabel=id=>[dimensions[id].length,dimensions[id].width,dimensions[id].height].map(x=>x.toFixed(3)).join(' × ')+' m'
