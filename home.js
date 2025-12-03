
function add(){
    person ={
        name:uname.value,
        age:age.value,
        weight:weight.value,
        height:height.value
    }

    localStorage.setItem('USERNAME',JSON.stringify(person))

    const bmi = (weight.value/(height.value*height.value))*10000

    if(bmi<18.5){

        result.innerHTML= `
     <h1 class="text-success fw-bold text-center">RESULT</h1>
     <h2 class="text-success mt-5">Hi..${person.name}</h2>
     <h3 class="text-success mt-3">Your BMI is ${bmi}</h3>
     <p class="fw-bold text-center mt-4">You are UnderWeight</p>
     </div>
     <button class=" btn bg-success w-20 h-10 mt-5 rounded-5 text-light fw-bold" style="margin-left: 440px;" onclick="back()">Back</button>
     <p class="mt-5 fw-bold">“Take care of your body—every workout you finish today builds a stronger, healthier you for tomorrow.”</p>
   
      `   
    }else if(bmi<25.0){
         result.innerHTML= `
     <h1 class="text-success fw-bold text-center">RESULT</h1>
     <h2 class="text-success mt-5">Hi..${person.name}</h2>
     <h3 class="text-success mt-3">Your BMI is ${bmi}</h3>
     <p class="fw-bold text-center mt-4>You are Normal</p>
     </div>
     <button class=" btn bg-success w-20 h-10 mt-5 rounded-5 text-light fw-bold" style="margin-left: 440px;" onclick="back()">Back</button>
     <p class="mt-5 fw-bold">“Take care of your body—every workout you finish today builds a stronger, healthier you for tomorrow.”</p>
   
      `
    }else if(bmi<35.0){
         result.innerHTML= `
     <h1 class="text-success fw-bold text-center">RESULT</h1>
     <h2 class="text-success mt-5">Hi..${person.name}</h2>
     <h3 class="text-success mt-3">Your BMI is ${bmi}</h3>
     <p class="fw-bold text-center mt-4>You are Obese</p>
     </div>
     <button class=" btn bg-success w-20 h-10 mt-5 rounded-5 text-light fw-bold" style="margin-left: 440px;" onclick="back()">Back</button>
     <p class="mt-5 fw-bold">“Take care of your body—every workout you finish today builds a stronger, healthier you for tomorrow.”</p>
   
      `
    }else{
         result.innerHTML= `
     <h1 class="text-success fw-bold text-center">RESULT</h1>
     <h2 class="text-success mt-5">Hi..${person.name}</h2>
     <h3 class="text-success mt-3">Your BMI is ${bmi}</h3>
     <p>You entered Wrong</p>
     </div>
     <button class=" btn bg-success w-20 h-10 mt-5 rounded-5 text-light fw-bold" style="margin-left: 440px;" onclick="back()">Back</button>
     <p class="mt-5 fw-bold">“Take care of your body—every workout you finish today builds a stronger, healthier you for tomorrow.”</p>
   
      `
    }
     
     
        
     }

     function back(){
        window.location = './index.html'
     }












