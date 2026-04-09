const day = document.getElementById('day')
const first = document.getElementById('first')
const second = document.getElementById('second')
const third = document.getElementById('third')
const fourth = document.getElementById('fourth')
const fifth = document.getElementById('fifth')
const count = document.getElementById('count')

day.addEventListener('input',()=>{
    if(day.value == 0){
        first.innerHTML = `$0.19`
        second.innerHTML = `$0.29`
        third.innerHTML = `$0.59`
        fourth.innerHTML = `$0.79`
        fifth.innerHTML = `$1.29`
        count.innerHTML = "1 День"
    }
    if(day.value == 1){
        first.innerHTML = `$0.29`
        second.innerHTML = `$0.49`
        third.innerHTML = `$0.99`
        fourth.innerHTML = `$1.49`
        fifth.innerHTML = `$2.49`
        count.innerHTML = "2 Дня"
    }
    if(day.value == 2){
        first.innerHTML = `$0.89`
        second.innerHTML = `$1.59`
        third.innerHTML = `$2.89`
        fourth.innerHTML = `$4.29`
        fifth.innerHTML = `$7.99`
        count.innerHTML = "10 Дней"
    }
    if(day.value == 3){
        first.innerHTML = `$1.99`
        second.innerHTML = `$3.99`
        third.innerHTML = `$6.99`
        fourth.innerHTML = `$9.99`
        fifth.innerHTML = `$18.99`
        count.innerHTML = "30 Дней"
    }
})