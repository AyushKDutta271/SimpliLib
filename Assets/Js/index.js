
        function offerCalc()
        {
            let futureDate= new Date('2026-04-27T00:00:00');
            let currentDate= Date.now();

            let timeDiff=futureDate-currentDate;
      
            let hrs= String(Math.floor(timeDiff/3600000)).padStart(2,'0');
            let mins= String(Math.floor((timeDiff%3600000)/60000)).padStart(2,'0');
            let secs= String((Math.floor(timeDiff%60000)/1000).toFixed(2)).padStart(2,'0');
            let h=  document.getElementById('hrs-content');
            let m= document.getElementById('mins-content');
            let s= document.getElementById('secs-content');

            h.innerHTML=`<b>${hrs}</b>`;
            m.innerHTML=`<b>${mins}</b>`;
            s.innerHTML=`<b>${secs}</b>`;
        }

        setInterval(offerCalc,1000);

       let notBar= document.querySelector('.notification-div');
        let notBarCross=document.querySelector('.cross');
        notBarCross.addEventListener('click',()=>
    {
        notBar.style.display="none";
    })

       setTimeout(()=>{
        notBar.style.display="block";
        notBar.style.marginLeft="auto";
        notBar.style.marginRight="auto";
       },8000);


       
       
       