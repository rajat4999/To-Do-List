let inp=document.querySelector("#inp");
function check(x){
    if(x==="") return false;
    return true;
}
let list=document.querySelector(".list");
let item=document.querySelector(".items");
let addBtn=document.querySelector("#addbtn");
addBtn.addEventListener("click",function(){
    let x=inp.value;
    x=x.trim();
    inp.value="";
    let def=document.querySelector(".def");
    if(!check(x)) alert("Task can't be empty!");
    else{
        if(def) def.remove();
        let newtask=newTask(x);
        item.appendChild(newtask);
        newtask.classList.add("itemlist");
    }
})
item.addEventListener("click",function(e){
    if(e.target.nodeName=="BUTTON"){
        let li=e.target.parentElement;
        li.remove();
        if(item.children.length==0){
        let d=newdef();
        list.appendChild(d);
    }
    }
    console.dir(e.target);
    if(e.target.nodeName=="DIV" || e.target.nodeName=="SPAN"){
        // let li=e.target.parentElement;
        if(e.target.classList.length==1)e.target.classList.add("disable");
        else e.target.classList.remove("disable");
    }
    // if(item.children.length!==0) d.remove();
    
})

function newTask(x){
    let li=document.createElement("div");
    let sp=document.createElement("span");
    sp.innerText=x;
    sp.classList.add("text");
    li.appendChild(sp);
    let del=document.createElement("button");
    del.innerHTML="&#x2716;"
    li.appendChild(del);
    del.classList.add("delete");
    return li;
}
function newdef(){
    let lst=document.createElement('div');
    let tck=document.createElement('h3');
    tck.innerHTML="&#x2705;"
    tck.classList.add('tick');
    lst.appendChild(tck);
    let h3=document.createElement('h3');
    h3.innerText="All tasks completed!";
    lst.appendChild(h3);
    let p=document.createElement('p');
    p.innerText="Nice work. Add a new task to get started again";
    lst.appendChild(p);
    lst.classList.add("def");
    return lst;
}
