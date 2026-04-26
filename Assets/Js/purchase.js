



let generationId=document.getElementById('gen-id');

let ch=['a','b','c','X','Y','Z',1,2,3];

function shuffle(...args)
{
    flag=false;
    return new Promise((resolve,reject)=>
    {
        setTimeout(()=>
        {
            for(let i=0; i<args.length; i++)
            {
                args.sort(()=>Math.random()-0.5);
                flag=true;
            }

            if(flag)
            {
                resolve(args);
            }
            else
            {
                reject(new Error("Failed to generate coupon"));
            }
        },3000);
 
    });
      
}


let conc= document.getElementById('ack');

generationId.addEventListener('click',async ()=>
{
   try
   {
    let promiseState= await shuffle(...ch);
    coupon=promiseState.join('');
    conc.innerHTML=`Coupon is successfully generated <strong>${coupon}</strong>`;
   }
   catch(err)
   {
    conc.innerText=`Coupon couldn't be generated...try again!`;
   }
}
);

let apply=document.querySelector('.apply-btn')
let coupon=document.getElementById('coupon-id');
let pay=document.getElementById('pay-amt');
apply.addEventListener('click',()=>
{
    let inputVal=coupon.value;
    let disc;
    setTimeout(()=>
    {
        disc=199-(0.2*199);
        pay.innerHTML=`Rs.${disc}  <button style='background-color:#0cf277'>PAY</button>`;
    },8000);

    setTimeout(()=> pay.textContent='Applying 20% discount, please wait...',2000);

   
});