function a(){
     

    b();

    function b(){


        console.log(x);
        console.log(y);
    }

}

let x=50;
a();



if(true){
let y=110;
a();

}