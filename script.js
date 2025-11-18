let btn=document.querySelector('button');
let main=document.querySelector('main');
let arr=['Hey!I am Harsh','You are Looking for ME','ALMIGHTY','Dhisoom😶‍🌫️','JS is Love'];
btn.addEventListener('click',function(){
    let fill= Math.floor(Math.random()*arr.length);
    let h2=document.createElement('h2');
    let x= Math.random()*100;
    let y=Math.random()*100;
    let rot=Math.random()*360;
    h2.innerHTML=arr[fill];
    h2.style.position='absolute';
    h2.style.top=x + '%';
    h2.style.left=y + '%';
    h2.style.color='white';
    h2.style.rotate= rot +'deg';
    main.appendChild(h2);
    console.log(h2); 
})







