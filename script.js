// // دالة لعرض نموذج استعادة كلمة المرور وإخفاء نموذج تسجيل الدخول
// function showForgotPassword() {
//     document.getElementById('login-form').style.display = 'none';
//     document.getElementById('forgot-password-form').style.display = 'block';
// }

// // دالة لعرض نموذج تسجيل الدخول وإخفاء نموذج استعادة كلمة المرور
// function showLogin() {
//     document.getElementById('forgot-password-form').style.display = 'none';
//     document.getElementById('login-form').style.display = 'block';
// }

// // التحقق من بيانات تسجيل الدخول
// document.querySelector('.login-form')?.addEventListener('submit', function(event) {
//     event.preventDefault(); // منع إعادة تحميل الصفحة

//     // بيانات عشوائية لمستخدم (بدون قاعدة بيانات حالياً)
//     const correctUsername = "user";
//     const correctPassword = "password123";

//     // الحصول على اسم المستخدم وكلمة المرور المدخلة
//     const username = document.getElementById('username').value;
//     const password = document.getElementById('password').value;

//     // التحقق من صحة بيانات تسجيل الدخول
//     if (username === correctUsername && password === correctPassword) {
//         alert("Login successful! Redirecting to the home page...");
//         window.location.href = "index.html"; // إعادة توجيه إلى الصفحة الرئيسية
//     } else {
//         alert("Incorrect username or password. Please try again.");
//     }
// });

// // التحقق من البريد الإلكتروني لإعادة تعيين كلمة المرور
// document.querySelector('.reset-password-form')?.addEventListener('submit', function(event) {
//     event.preventDefault(); // منع إعادة تحميل الصفحة

//     const email = document.getElementById('email').value;

//     // تحقق بسيط من صحة صيغة البريد الإلكتروني
//     if (email.includes("@") && email.includes(".")) {
//         alert("Password reset link has been sent to " + email + ". Please check your inbox.");
//         showLogin(); // العودة إلى نموذج تسجيل الدخول بعد التنبيه
//     } else {
//         alert("Please enter a valid email address.");
//     }
// });



// إظهار حقل البحث عند الضغط على ايقونة البحث

document.querySelector('.fi-rr-search')?.addEventListener('click', ()=>{
    document.querySelector('.search input').classList.toggle('show')
})


// تضليل رأس الصفحة عند النزول في الصفحة

window.addEventListener("scroll", ()=>{
    if(window.scrollY >= 100){
        document.querySelector('.navbar').classList.add('show-header')
    }else{
        document.querySelector('.navbar').classList.remove('show-header')
    }
    
})

var price = 0
let people = document.querySelector('.people')?.value

// تغيير عدد الأيام

document.querySelector('.people')?.addEventListener('input', ()=>{
     people = document.querySelector('.people').value
     document.querySelectorAll('.room').forEach(e=>{
        if(e.checked) pricing(people, (e.getAttribute('data-price') * 1))
     } )
    document.querySelector('.people-count span').innerText = 
    `${people} ${people * 1 === 1? 'person' : 'people'}`
})


document.querySelectorAll('.room')?.forEach(e=>e.addEventListener('change', ()=>{
    pricing(people, (e.getAttribute('data-price') * 1))
    changeData(e.getAttribute('data-type'))

}))


// تغيير الأسعار بناءا على نوع الغرفة وعدد أيام الإقامة
function pricing(people, roomType){
    price = roomType * people
    document.querySelector('.price').innerText = `Total price: ${price}$  per day`
}

function changeData(roomName){

    let room = rooms_Data.filter(e=>e.room_name === roomName)[0]


    // تغيير الصور المرتبطة بنوع الغرفة
    document.querySelectorAll('.room-images img').forEach((img, i)=>{
        
        img.src = `/images/${room.room_images[i]}`
    })

    // تغيير الاسم والوصف
    document.querySelector('.room-details h2').innerHTML = room.room_name
    document.querySelector('.room-details p').innerHTML = room.room_discreption
}


// بيانات الغرف والاسعار
const rooms_Data = [
    {
        room_name: 'Single Room',
        room_price: 200,
        room_discreption: 'Enjoy a comfortable stay in our well-equipped single room.',
        room_images: [
            'single-room1.jpg',
            'single-room2.jpg',
            'single-room3.jpg',
        ]
    },
    {
        room_name: 'Double Room',
        room_price: 500,
        room_discreption: 'Enjoy extra space and comfort with our luxurious double room, perfect for two guests.',
        room_images: [
            'double-room1.jpg',
            'double-room2.jpg',
            'double-room3.jpg',
        ]
    },
    {
        room_name: 'Suite',
        room_price: 800,
        room_discreption: 'Experience luxury in our exclusive suite',
        room_images: [
            'suite1.jpg',
            'suite2.jpg',
            'suite3.jpg',
        ]
    },
]


// تغيير نوع الدفع في صفحة الدفع
document.querySelectorAll('.payment-methods input')?.forEach(e=>{
    e.addEventListener('change', ()=>{
        if(e.className === "Apple Pay"){
            document.querySelector('.payment-details h2').innerHTML = e.className
            document.querySelector('.payment-name').classList.add('hide')
            document.querySelector('.payment-card').classList.add('hide')
            document.querySelector('.payment-data').classList.add('hide')
        }else{
            document.querySelector('.payment-name').classList.remove('hide')
            document.querySelector('.payment-card').classList.remove('hide')
            document.querySelector('.payment-data').classList.remove('hide')
            document.querySelector('.payment-details h2').innerHTML = e.className
        }
    })
})

// لاختصار استدعاء العنصر الواحد
function id(id){
    return document.querySelector(id)
}

// لاختصار استدعاء العناصر
function ids(id){
    return document.querySelectorAll(id)
}


ids('[name="value-radio-signing"]').forEach(e=>{
    e.addEventListener('input', ()=>{
        id('.with-sign-up-block').style.display = 'block'
        id('.with-sign-up-flex').style.display = 'flex'
        id('.not-employee-flex').style.display = 'flex'
        id('.not-employee-block').style.display = 'block'
        id('.with-sign-in').style.display = 'block'
        id('.button-submit').innerHTML = "Sign In"
        switch (e.value) {
            case 'employee':
                id('.with-sign-up-block').style.display = 'none'
                id('.with-sign-up-flex').style.display = 'none'
                id('.not-employee-block').style.display = 'none'
                id('.not-employee-flex').style.display = 'none'
            break;
            case 'sign_up':
                id('.with-sign-in').style.display = 'none'
                id('.button-submit').innerHTML = "Sign Up"
            break;
            case 'sign_in':
                id('.with-sign-up-block').style.display = 'none'
                id('.with-sign-up-flex').style.display = 'none'
            break;
        
            default:
                break;
        }
    })
})
