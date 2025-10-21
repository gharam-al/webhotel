// لاختصار استدعاء العنصر الواحد
function id(id){
    return document.querySelector(id)
}

// لاختصار استدعاء العناصر
function ids(id){
    return document.querySelectorAll(id)
}



ids('.service').forEach(e=>{
    e.addEventListener('click', ()=>{

        // function change_icon(){
            let old_class = e.querySelector('i').className
            e.querySelector('i').className = old_class === 'fi fi-rr-add c'? 'fi fi-rr-minus-circle c' : 'fi fi-rr-add c';
        // }

        // ids('.service-content').forEach(n=>{
        //     n.classList.remove('height-full')
        // })

        let content = e.parentNode.querySelector('.service-content')

        if(content.className.includes('resturant-service') ){
            id('.massage-service').classList.remove('height-full')
            id('.massage-service').parentNode.querySelector('i').className = 'fi fi-rr-add c'
        }else{
            id('.resturant-service').classList.remove('height-full')
            id('.resturant-service').parentNode.querySelector('i').className = 'fi fi-rr-add c'
        }
        
        

        content.className.includes('height-full')? 
        content.classList.remove('height-full') :
        content.classList.add('height-full') 
    })
})