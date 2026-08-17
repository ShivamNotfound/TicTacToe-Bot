

let oneone =document.getElementById("oneone")
let onetwo = document.getElementById("onetwo")
let onethree = document.getElementById("onethree")
let twoone = document.getElementById("twoone")
let twotwo = document.getElementById("twotwo")
let twothree = document.getElementById("twothree")
let threeone = document.getElementById("threeone")
let threetwo = document.getElementById("threetwo")
let threethree = document.getElementById("threethree")
let game_status = document.getElementById("status")

let div_list = [[oneone, onetwo, onethree], 
                [twoone, twotwo, twothree],
                [threeone, threetwo, threethree]
]
let players = ["X","O"]
let whowon = {"X":1,"O":-1}
let index = 0
let box_list = [[-1,-1,-1],
                [-1,-1,-1],
                [-1,-1,-1]]

oneone.addEventListener("click",()=>start(1,1))
onetwo.addEventListener("click",()=>start(1,2))
onethree.addEventListener("click",()=>start(1,3))
twoone.addEventListener("click",()=>start(2,1))
twotwo.addEventListener("click",()=>start(2,2))
twothree.addEventListener("click",()=>start(2,3))
threeone.addEventListener("click",()=>start(3,1))
threetwo.addEventListener("click",()=>start(3,2))
threethree.addEventListener("click",()=>start(3,3))


function freeze(){
    for (let i of div_list)
    {
        for (let cells of i) {
            cells.removeEventListener("click",()=>start());
            cells.style.pointerEvents = "none";
        }
    }
}
function check_status(box_list){

    for (let i = 0; i < 3; i++) {
        if (box_list[i][0] !== -1 && (box_list[i][0] === box_list[i][1] && box_list[i][1] === box_list[i][2])) {

            return whowon[box_list[i][0]];
        }
        if (box_list[0][i] !== -1 && (box_list[0][i] === box_list[1][i] && box_list[1][i] === box_list[2][i])) {

            return whowon[box_list[0][i]];
        }
    }
    if (box_list[0][0] !== -1 && (box_list[0][0] === box_list[1][1] && box_list[1][1] === box_list[2][2])) {

        return whowon[box_list[0][0]];
    }
    if (box_list[1][1] !== -1 && (box_list[0][2] === box_list[1][1] && box_list[1][1] === box_list[2][0])) {

        return whowon[box_list[0][2]];
    }
    let flag = 1
    for (let i of box_list) {
        if (i.includes(-1)){
            flag = 0
            break
        }
    }
    if(flag==1){
        
        return 0}
    return undefined

}


async function play(r, c){
    if(box_list[r-1][c-1]==-1)
    {
        index = 1-index;
        div_list[r-1][c-1].textContent = players[index];
        div_list[r-1][c-1].style.color = "green"
        box_list[r-1][c-1] = players[index];
        let flag=check_status(box_list);
        if(flag==1){
            game_status.textContent = "X won"
            console.log("X won")
            freeze()
        }
        if(flag==-1){
            game_status.textContent = "O won"
            console.log("O won")
            freeze()
        }
        return 1
    }
    return 0
    
}


async function start(r,c){
    
    let result = await play(r, c)
    if (result==1){
        let ismax = (index==1)?1:0;
        let [_,move] = minimax(box_list, ismax)
        await playbot(move)
        box_list = move.map((r)=>[...r])
        let flag=check_status(box_list);
        if(flag==1){
            freeze()
            game_status.textContent = "X won"
            console.log("X won")
        }
        if(flag==-1){
            freeze()
            game_status.textContent = "O won"
            console.log("O won")
        }
        if(flag==0){
            game_status.textContent = "Draw"
        }
        index=1-index

    }
}

function playbot(move)
{
    for(let i=0;i<move.length;i++)
    {
        for(let j=0;j<move[0].length;j++)
        {
            if (move[i][j]!==box_list[i][j])
            {
                div_list[i][j].textContent=move[i][j]
                div_list[i][j].style.color = "red"
            }
        }
    }
}





function minimax(box_list, is_max){

    let result = check_status(box_list)
    if (result!==undefined){
        return [result, box_list.map((r)=>[...r])]
    }

    if (is_max){
        let max_eval = [Number.NEGATIVE_INFINITY, NaN]
        for (let i of get_all_moves(box_list,"X")){
            let current_eval = minimax(i,false)
            if(max_eval[0]<current_eval[0])
            {max_eval = [current_eval[0],i]}
        }
        return max_eval

    }
    else{
        let min_eval = [Number.POSITIVE_INFINITY, NaN]
        for (let i of get_all_moves(box_list,"O")){
            let current_eval = minimax(i,true)
            if(min_eval[0]>current_eval[0])
            {min_eval = [current_eval[0],i]}
        }
        return min_eval
    }

}


function get_all_moves(box_list, player){
    let moves = []
    for(let i=0;i<box_list.length;i++){
        for(let j=0;j<box_list[0].length;j++){
        let current = box_list.map((r) => [...r])
        if (box_list[i][j] == -1){
            current[i][j] = player
            moves.unshift(current)
        }
        }
    }
    return moves
}