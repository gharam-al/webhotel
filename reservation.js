


// لاختصار استدعاء العنصر الواحد
function id(id){
    return document.querySelector(id)
}

// لاختصار استدعاء العناصر
function ids(id){
    return document.querySelectorAll(id)
}

// لاختصار بناء العناصر
function create(ele, parent, content = '', cls = '', attr = []){
    const e = document.createElement(ele)
    e.innerText = content
    e.className = cls   
    if(attr.length > 0 ){
        attr.forEach(a=>e.setAttribute(a.name, a.value))       
    }
    parent.appendChild(e)
    return e
}


const days_of_week = ['sat', 'sun', 'mon', 'tue', 'wed', 'thr', 'fri']
const rooms = [ 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118]

let reservation_type = 'room_reservation'

class Reservation {
    constructor(arrived, left, room, type){
        this.ID = Date.now();
        this.arrived = arrived
        this.left = left
        this.room = room
        this.type = type
    }
}

ids('.select-type').forEach(e=>{
    e.addEventListener('input', ()=>{
        reservation_type = e.value

        id('.reservatio-data').innerHTML = ''
        createReservationTable()
    })
})


let reservations = []

function createReservationTable(){
    const table = id('.reservatio-data')
    for(let i = 0; i < 19; i++){
        const col = create('div', table, '', 'col')
        for(let j = 0; j < 31; j++){
            if(i === 0){          
                create('span', col, `${("0" + (j+1)).slice(-2)}-${days_of_week[j%7]}`, 'field day')
            }else{      
                createTable(i, j, col, reservation_type)
            }
        }
    }
    console.log(reservations)
}


function createTable(rowNum, colNum, parent, type){ 
    let field;  
    rowNum-- // تم تجاوز رقم 0 في اول سطر للايام
    colNum--
    let isRes = isReserved(rowNum, colNum, type);


    field = create('span', parent, '', isRes.result, isRes.obj !== undefined? [ {name: 'data-reserve', value: isRes.obj}, {name: 'data-ID', value: isRes.ID}] : []);
 
        function InternalFun(){
            if( field.getAttribute('data-reserve') === 'reserved'){
                createPopUpUpdate(field.getAttribute('data-ID'))
            }else{
                createPopUpCreate(colNum, rowNum)
            }    
        }

        field.onclick = ()=>{
            InternalFun()
        }     
}


function isReserved(rowNum, colNum, type){

    var result = 'field' ; 
    var obj = 'not-reserved';



    for(let o = 0; o < reservations.length; o++){
        let res = reservations[o]

        if(
            colNum >= res.arrived &&
            colNum <= res.left && 
            rooms[rowNum] === Number(res.room) && 
            type === res.type
        )
        {
            console.log(res.ID)
            result = `reserve ${res.type === reservation_type? res.type : ''} ${res.arrived === colNum? 'first' : res.left === colNum? 'last' : 'mid'}`
            obj = res
            return {result: result, obj: 'reserved', ID: res.ID}
        }
    }

    return {result: "field", obj: obj}

    
    
}


function addReservation(data){

    const {
        arrived,
        left,
        room,
        reservation_type
    } = data
    
    let new_Reservation = new Reservation(
        arrived,
        left,
        room,
        reservation_type
    )

    reservations.push(new_Reservation)
    id('.reservatio-data').innerHTML = ''
    createReservationTable()

}

function updateReservation(ID, newRes){
    reservations = reservations.filter(e=>e.ID !== ID)
    reservations.push(newRes)
    id('.reservatio-data').innerHTML = ''
    createReservationTable()
}

function deleteReservation(ID){
    reservations = reservations.filter(r=>r.ID !== ID)
    id('.reservatio-data').innerHTML = ''
    createReservationTable()
}


function closeModel(){
    id('#name').value = ''
    id('#count').value = ''
    id('#days').value = 1
    id('.delete').style.display = 'none'
    id('.reservation-manager-wrapper').style.display = 'none' 
}

function createPopUpUpdate(id){

      deleteReservation(Number(id))
    
}


function createPopUpCreate(day, room){

    const room_num = rooms[room]

    let newRes = {
        arrived: day,
        left: day,
        room: room_num,
        reservation_type: reservation_type
    }
    addReservation(newRes)
}


createReservationTable()