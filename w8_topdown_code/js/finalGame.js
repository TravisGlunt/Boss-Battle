var c = document.querySelector(`canvas`)
var ctx = c.getContext(`2d`)
var fps = 1000/60
var timer = setInterval(main, fps)

//setup
var state;
var movePosition = new GameObject()
var movePositions = [];
var avatar = new GameObject();
var boss = new GameObject();
var button = new GameObject();
var timer = 6000;
var attack = new GameObject()
var attacks = [];
var attackIndicator = new GameObject()
var attackIndicators = [];
var attackTimer = 180;
var attackTimer1 = 1200;
var attackTimer2 = 250;
var attackIndicatorPos = [{x:50,y:350},{x:50,y:480},{x:245,y:550},{x:100,y:550},{x:395,y:550}];

function buildAttacks(){
    attacks[0] = new GameObject();
    attacks[0].x = 10000;//250-5;
    attacks[0].y = 350;
    attacks[0].w = 350;
    attacks[0].h = 100;
    attacks[0].color = "red";

    attacks[1] = new GameObject();
    attacks[1].x = 10000;//250-5;
    attacks[1].y = 480;
    attacks[1].w = 350;
    attacks[1].h = 100;
    attacks[1].color = "red";

    attacks[2] = new GameObject();
    attacks[2].x = 10000;//100;
    attacks[2].y = 420;
    attacks[2].w = 75;
    attacks[2].h = 200;
    attacks[2].color = "red";

    attacks[3] = new GameObject();
    attacks[3].x = 10000;//250-5;
    attacks[3].y = 420;
    attacks[3].w = 75;
    attacks[3].h = 200;
    attacks[3].color = "red";

    attacks[4] = new GameObject();
    attacks[4].x = 10000;//395;
    attacks[4].y = 420;
    attacks[4].w = 75;
    attacks[4].h = 200;
    attacks[4].color = "red";
}

buildAttacks();

function main()
{
    ctx.clearRect(0,0,c.width,c.height); 
    state()
}

function init()
{
    state = menu

    button.color = 'blue'

    boss.color = 'red'
    boss.h = 150
    boss.w = 150
    
    avatar.color = 'blue'
    avatar.h = 25
    avatar.w = 25
    
    movePositions[0] = new GameObject()
    movePositions[0].x  =  100;
    movePositions[0].y  =  350;
    movePositions[0].color  =  `black`;
    movePositions[0].h  =  10;
    movePositions[0].w  =  10;

    movePositions[1] = new GameObject()
    movePositions[1].x  =  250-5;
    movePositions[1].y  =  350;
    movePositions[1].color  =  `black`;
    movePositions[1].h  =  10;
    movePositions[1].w  =  10;

    movePositions[2] = new GameObject()
    movePositions[2].x  =  395;
    movePositions[2].y  =  350;
    movePositions[2].color  =  `black`;
    movePositions[2].h  =  10;
    movePositions[2].w  =  10;

    movePositions[3] = new GameObject()
    movePositions[3].x  =  100;
    movePositions[3].y  =  480;
    movePositions[3].color  =  `black`;
    movePositions[3].h  =  10;
    movePositions[3].w  =  10;

    movePositions[4] = new GameObject()
    movePositions[4].x  =  250-5;
    movePositions[4].y  =  480;
    movePositions[4].color  =  `black`;
    movePositions[4].h  =  10;
    movePositions[4].w  =  10;

    movePositions[5] = new GameObject()
    movePositions[5].x  =  395;
    movePositions[5].y  =  480;
    movePositions[5].color  =  `black`;
    movePositions[5].h  =  10;
    movePositions[5].w  =  10;

    attackIndicators[0] = new GameObject()
    attackIndicators[0].x  =  1000;
    attackIndicators[0].y  =  350;
    attackIndicators[0].color  =  `red`;
    attackIndicators[0].h  =  15;
    attackIndicators[0].w  =  15;
    
    attackIndicators[1] = new GameObject()
    attackIndicators[1].x  =  1000;
    attackIndicators[1].y  =  480;
    attackIndicators[1].color  =  `red`;
    attackIndicators[1].h  =  15;
    attackIndicators[1].w  =  15;
    
    attackIndicators[2] = new GameObject()
    attackIndicators[2].x  =  250-5;
    attackIndicators[2].y  =  1000;
    attackIndicators[2].color  =  `red`;
    attackIndicators[2].h  =  15;
    attackIndicators[2].w  =  15;
    
    attackIndicators[3] = new GameObject()
    attackIndicators[3].x  =  100;
    attackIndicators[3].y  =  1000;
    attackIndicators[3].color  =  `red`;
    attackIndicators[3].h  =  15;
    attackIndicators[3].w  =  15;
    
    attackIndicators[4] = new GameObject()
    attackIndicators[4].x  =  395;
    attackIndicators[4].y  =  1000;
    attackIndicators[4].color  =  `red`;
    attackIndicators[4].h  =  15;
    attackIndicators[4].w  =  15;


    avatar.x = movePositions[1].x
    avatar.y = movePositions[1].y
    
    boss.x = 250-5
    boss.y = 150

}

init();

function menu(){

    if(clicked(button))
    {
        state = game;
    }
    button.render();
    ctx.fillStyle = 'red'
    ctx.font = "16px Arial";
            let instructionText = "press to start";
            ctx.fillText(instructionText, c.width / 2 - (ctx.measureText
                (instructionText).width / 2), c.height / 2 + 10);
}

function game()
{
    //movement code
    if (q){
        avatar.x = movePositions[0].x
        avatar.y = movePositions[0].y
    }

     if (w){
        avatar.x = movePositions[1].x
        avatar.y = movePositions[1].y
    }
     if (ekey){
        avatar.x = movePositions[2].x
        avatar.y = movePositions[2].y
    }
     if (a){
        avatar.x = movePositions[3].x
        avatar.y = movePositions[3].y
    }
     if (s){
        avatar.x = movePositions[4].x
        avatar.y = movePositions[4].y
    }
     if (d){
        avatar.x = movePositions[5].x
        avatar.y = movePositions[5].y
    }

//generates teleport points
   for(let i=0;i< movePositions.length; i++)
   {
        movePositions[i].render()
   }
//generates attack indicators
for(let i=0;i< attackIndicators.length; i++)
   {
        attackIndicators[i].render()
   }
   console.log(attackTimer);
   if(attackTimer == 0 && attackOn){
    // attackIndicators[0].x = 50
    // attackIndicators[1].x = 50;
    // attackIndicators[1].y = 480;
    // attackIndicators[2].x = 250-5;
    // attackIndicators[2].y = 550;
    // attackIndicators[3].y = 550
    // attackIndicators[4].x = 395
    // attackIndicators[4].y = 550
    let attack = Math.round(rand(0,4));
    console.log(attack, attackIndicatorPos[attack].y);
    attackIndicators[attack].x = attackIndicatorPos[attack].x;
    attackIndicators[attack].y = attackIndicatorPos[attack].y;
    attackOn = false;
   }

   
   for(let i=0;i< attacks.length; i++){
        attacks[i].render();
   }
//hitbox code
   var hitBox = avatar.x < attack.x + 25 &&
                avatar.x + 25 > attack.x &&
                avatar.y < attack.y + 25 &&
                avatar.y + 25 > attack.y;

            if (hitBox == true){
                state = lose
            }
//timer code

        if (timer <= 0){
            state = win
        }
   avatar.render()
   boss.render()
   ctx.fillStyle = 'black'
    ctx.font = "16px Arial";
            let timerText = `TIME:${timer}`;
            ctx.fillText(timerText, c.width / 2 - (ctx.measureText
                (timerText).width / 2), c.height / 2 - 250);
            timer -= 1
    
    
    if(attackTimer >= 0){
       // attackTimer = 3000
       attackTimer -= 1
       attackOn = true;
    }
    
    attackTimer1 -= 1
    if(attackTimer1 == 0){
        attackTimer1 = 1000
    }
    
    attackTimer2 -= 2
    if(attackTimer2 == 0){
        attackTimer2 = 1500
    }
}

var attackOn = false;

function win()
{
    timer = 6000
    ctx.fillStyle = `blue`
    ctx.font = "50px Arial";
            let winText = `YOU WIN!`;
            ctx.fillText(winText, c.width / 2 - (ctx.measureText
                (winText).width / 2), c.height / 2 - 150);
                if(clicked(button))
    {
        state = game;
    }
    button.render();
    ctx.fillStyle = 'red'
    ctx.font = "16px Arial";
            let instructionText = "play again?";
            ctx.fillText(instructionText, c.width / 2 - (ctx.measureText
                (instructionText).width / 2), c.height / 2 + 10);
}

function lose()
{
    timer = 6000
    ctx.fillStyle = `red`
    ctx.font = "50px Arial";
            let winText = `YOU LOSE...`;
            ctx.fillText(winText, c.width / 2 - (ctx.measureText
                (winText).width / 2), c.height / 2 - 150);
                if(clicked(button))
    {
        state = game;
    }
    button.render();
    ctx.fillStyle = 'red'
    ctx.font = "16px Arial";
            let instructionText = "try again?";
            ctx.fillText(instructionText, c.width / 2 - (ctx.measureText
                (instructionText).width / 2), c.height / 2 + 10);
}
