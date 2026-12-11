var c = document.querySelector(`canvas`)
var ctx = c.getContext(`2d`)
var fps = 1000/60
var timer = setInterval(main, fps)

//setup
var state;
var movePosition = new GameObject()
var movePositions = []
var avatar = new GameObject();
var boss = new GameObject();
var button = new GameObject();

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
    avatar.color = 'green'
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
    button.render()
}

function game()
{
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


   for(let i=0;i< movePositions.length; i++)
   {
        movePositions[i].render()
   }

   avatar.render()
   boss.render()
}

function win()
{

}

function lose()
{

}
