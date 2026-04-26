let add =document.getElementById('bookBtn');
let close =document.querySelector('.close-btn-div');
let myDialog= document.querySelector('#myDialog');

let form=document.getElementById('form-content');
form.addEventListener('submit',(e)=>e.preventDefault());
add.addEventListener('click',()=>
{
    myDialog.showModal();
});

close.addEventListener('click',()=>{
    myDialog.close();
});


/* Logic for Performing CRUD on Library Array*/
let addBook=document.querySelector('.addBtn');

class Book{

    constructor(name,cover,author,genres,date)
    {
        this.name=name;
        this.cover=cover;
        this.author=author;
        this.genres=genres;
        this.date=date;
    }
}

let library=[];

addBook.addEventListener('click',addBookInLibrary);
let currentIndex=0;
function addBookInLibrary()
{
        let nameVal=document.getElementById('bookName').value;
        let coverVal=document.getElementById('bookCover').value;
        let authorVal=document.getElementById('bookAuthor').value;
        let genresVal=document.getElementById('genres').value;
        let dateVal=document.getElementById('date').value;
    if(library.length==0 || !library.find(x=>nameVal===x.name) )
    {
        let newBook = new Book(nameVal,coverVal,authorVal,genresVal,dateVal);
    
        library.push(newBook);

        display(currentIndex);
        currentIndex++;
        form.reset();
    }
    else{
        
    }
}

function display(index)
{
    let tableRow=document.createElement('tr'); 
    let tableId=document.getElementById('table-id');
    tableRow.style.border='2px solid black';

           let tableData1= document.createElement('td');
           tableData1.innerHTML=`<img src="${library[index].cover}" alt="Image Cover of Book${index}" />`;

           let tableData2=document.createElement('td');
           tableData2.innerHTML=`<p><b>Title: </b> ${library[index].name}</p>
                                <p><b>Author Name: </b> ${library[index].author}</p>
                                <p><b>Genres: </b> ${library[index].genres}</p>
                               <p><b>Publish Date: </b> ${library[index].date}</p>
                                 `;

            let tableData3=document.createElement('td');
            tableData3.innerHTML=`<button><a href="purchase.html" target="_blank">Purchase</a></button>
                                  <p><button id='${library[index].name}' onclick='removeBookFromLibrary(event,this.closest("tr"))' >Remove</button></p>`;
            
            tableData1.style.border='2px solid black';
            tableData2.style.border='2px solid black';
            tableData3.style.border='2px solid black';

            tableRow.appendChild(tableData1);
            tableRow.appendChild(tableData2);
            tableRow.appendChild(tableData3);

           let tableBody= document.getElementById('table-body');
           tableBody.appendChild(tableRow);
    
   
    
}



 let tableBody= document.getElementById('table-body');
function removeBookFromLibrary(event,row)
{
     let btn=  event.target;
    let bookName=btn.id;
    let removeIndex;
    library.splice(library.indexOf(bookName),1);
     row.innerHTML='';
    currentIndex--;
}
