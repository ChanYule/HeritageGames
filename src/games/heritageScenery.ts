// Draw below the moving pieces so the skyline never masks a projectile.
export function skyline(ctx:CanvasRenderingContext2D, width:number, height:number) {
  ctx.save();
  ctx.globalAlpha = .55;
  ctx.fillStyle = "#22414c";
  for(let column=0;column<24;column++) {
    const windows = 2+(column*7)%5;
    const left=column*width/24;
    ctx.fillStyle = "#20434d";
    ctx.fillRect(left,height-windows*8,width/24-2,windows*8);
    ctx.fillStyle = "#a78853";
    for(let row=1;row<windows;row++) if ((row+column)%3===0) ctx.fillRect(left+4,height-row*8,4,3);
  }
  // Three towers and the curved roofline at Marina Bay.
  ctx.translate(width*.6,height);
  ctx.fillStyle = "#31525b";
  for(const x of [0,28,56]) ctx.fillRect(x,-65,17,65);
  ctx.beginPath();
  ctx.moveTo(-14,-78);
  ctx.quadraticCurveTo(40,-65,95,-79);
  ctx.lineTo(82,-66);
  ctx.lineTo(-6,-65);
  ctx.fill();
  ctx.restore();
}

export function mosaicBorder(ctx:CanvasRenderingContext2D, width:number, height:number) {
  ctx.save();
  ctx.strokeStyle="#24554e";
  ctx.lineWidth=3;
  ctx.strokeRect(2,2,width-4,height-4);
  const count = Math.round(width/48);
  for(let i=0;i<count;i++) {
    const x=width*(i+.5)/count;
    for(const y of [12,height-12]) {
      ctx.fillStyle=i%2 ? "#b05535" : "#387d6f";
      ctx.beginPath();
      ctx.moveTo(x-13,y);
      ctx.lineTo(x,y-7);
      ctx.lineTo(x+13,y);
      ctx.lineTo(x,y+7);
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.restore();
}
