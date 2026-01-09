let tasks = []
const countHandle = document.getElementById('count');
const listHandle = document.getElementById('list');
countHandle.textContent = tasks.length

window.onload = function() {  // useEffect(() => {},[])
    axios.get('http://localhost:5050/tasks')
    .then((response) => {
        console.log(response.data)
        const data = response.data;
        tasks = data; // update the state
        countHandle.textContent = tasks.length; // update the UI

        tasks.forEach((ele) => {
            const liTag = document.createElement('li');
            const textNode = document.createTextNode(ele.title);
            liTag.appendChild(textNode);

            const removeBtn = this.document.createElement('button');
            removeBtn.textContent = "remove"
            liTag.appendChild(removeBtn);

            removeBtn.addEventListener('click', () => {
                axios.delete(`https://localhost:5050/tasks/${ele._id}`)
                .then((response) => {
                console.log(response.data)
                const data = response.data;
                //remove element from array
                const index = tasks.findIndex(task => task._id == data._id);
                tasks.splice(index, 1);

                // remove li from the UI
                liTag.parentElement.removeChild(liTag);
                //updating the listCount
                countHandle.textContent = tasks.length
                })
                .catch((err) => {console.log(err.message)})

            })

            listHandle.appendChild(liTag);
        })
    })
    .catch((err) => { 
        console.log(err)
    })
}

