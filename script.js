let title = document.querySelector('#title');
let content = document.querySelector('#content');
let button = document.querySelector('button');
let notes = document.querySelector('#notes');

function addNote(){
     let noteTitle=title.value;
     let noteContent=content.value;

         if (!noteTitle && !noteContent)
             return;
     let newNote = document.createElement('div');
     newNote.classList.add('note');
     newNote.innerHTML=`
           <div> <h3>${noteTitle}</h3>
           <p>${noteContent}</p></div>
           <button class="deleteBtn">❌</button>`
           notes.appendChild(newNote);

        //    save data in localStorage
        let arr = JSON.parse(localStorage.getItem("myNotes"))||[];
        arr.push({title:noteTitle, content: noteContent});
        localStorage.setItem("myNotes", JSON.stringify(arr));

        //  Remove Text by delete btn
          let dltBtn =  newNote.querySelector('.deleteBtn');
          dltBtn.addEventListener('click', ()=>{
          newNote.remove()
      })

      title.value = "";
      content.value = "";
}

button.addEventListener('click', addNote);

// LOAD NOTES FROM LOCALSTORAGE

function loadNotes(){
    let saved = JSON.parse(localStorage.getItem("myNotes"))||[];
    saved.forEach(note=>{
        let newNote = document.createElement('div');
     newNote.classList.add('note');
     newNote.innerHTML=`
           <div> <h3>${note.title}</h3>
           <p>${note.content}</p></div>
           <button class="deleteBtn">❌</button>`
           notes.appendChild(newNote);

        //  Remove note by delete btn
          let dltBtn =  newNote.querySelector('.deleteBtn');
          dltBtn.addEventListener('click', ()=>{
          newNote.remove()

              // remove from localStorage
            let saved = JSON.parse(localStorage.getItem("myNotes")) || [];
            saved = saved.filter(n => !(n.title === note.title && n.content === note.content));
            localStorage.setItem("myNotes", JSON.stringify(saved));

      });
    });
    
}
loadNotes()