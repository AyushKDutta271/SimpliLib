


let searchButton=document.getElementById('search-button');
let form=document.querySelector('.searchForm');
form.addEventListener('submit',e=>e.preventDefault());

searchButton.addEventListener('click',()=>{
    let searchInput=document.getElementById('form-control');
    let str=searchInput.value;
    let finalStr=encodeURI(str);
    fetch(`https://openlibrary.org/search.json?q=${finalStr}`)
        .then(data=>data.json())
        .then(x=>{
           if(x.docs.length === 0) {
                console.log("No results found.");
                return;
            }

             let key= x.docs[0].cover_edition_key;
           let img=`https://covers.openlibrary.org/b/olid/${key}-L.jpg`;
           
           let title=x.docs[8].title;
           let authorName=x.docs[0].author_name;
           let publishDate=x.docs[14].first_publish_year;
            let langs=x.docs[3].language.filter(lang=>lang==='eng' || lang==='hin' || lang==='spa' || lang==='chi' || lang==='jpn');
            let objRes={
                cover:img,
                name:title,
                author:authorName,
                publish:publishDate,
                lang:langs
           }
           console.log(objRes)
           return objRes;
        })
        .then(res=>{
            
            let path=res.cover;
            let tableRow=document.getElementById('trow');
            tableRow.innerHTML='';
           let tableData1= document.createElement('td');
           tableData1.innerHTML=`<img src=${path} />`;

           let tableData2=document.createElement('td');
           tableData2.innerText=`Title: ${res.name}
                                 Author Name: ${res.author}
                                 publishing Date: ${res.publish}
                                 Available languages: ${res.lang.join(',')}`;

            let tableData3=document.createElement('td');
            tableData3.innerHTML=`<p>Rs. 199</p>
                                <button><a href="purchase.html" target="_blank">Purchase</a></button>`;

            tableRow.appendChild(tableData1);
            tableRow.appendChild(tableData2);
            tableRow.appendChild(tableData3);
    

        });
})