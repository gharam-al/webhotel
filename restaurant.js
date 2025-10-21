// لاختصار استدعاء العنصر الواحد
function id(id){
    return document.querySelector(id)
}

// لاختصار استدعاء العناصر
function ids(id){
    return document.querySelectorAll(id)
}

ids('.add').forEach(btn=>{
    btn.addEventListener('click', ()=>{
        let val = btn.parentNode.querySelector('.meal-value').innerHTML
        let newVAl = Number(val) + 1
        btn.parentNode.querySelector('.meal-value').innerHTML = newVAl
        
    })
})

ids('.minus').forEach(btn=>{
    btn.addEventListener('click', ()=>{
        let val = btn.parentNode.querySelector('.meal-value').innerHTML
        if(val > 0){
            let newVAl = Number(val) - 1
            btn.parentNode.querySelector('.meal-value').innerHTML = newVAl
        }        
    })
})