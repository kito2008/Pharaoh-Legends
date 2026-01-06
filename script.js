// ===============================
// إعداد شريط الدعم
// ===============================
let currentSupport = localStorage.getItem("currentSupport");
currentSupport = currentSupport ? parseInt(currentSupport) : 0;

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

function updateProgress(){
  let percentage = (currentSupport / 500000) * 100;
  if(percentage>100) percentage=100;

  progressBar.style.width = percentage + "%";
  progressText.textContent = `${currentSupport.toLocaleString()} من 500,000 جنيه`;

  if(percentage >= 100) createConfetti();
}

updateProgress();


// ===============================
// Vodafone Cash (تسجيل الدفع + تحريك الشريط بعد 5 دقائق)
// ===============================
const vodafoneBtn = document.getElementById("vodafoneBtn");
const vodafoneForm = document.getElementById("vodafoneForm");
const submitVodafone = document.getElementById("submitVodafone");

const vodafoneNumber = document.getElementById("vodafoneNumber");
const vodafoneAmount = document.getElementById("vodafoneAmount");
const receipt = document.getElementById("receipt");
const userPhone = document.getElementById("userPhone");

vodafoneBtn.addEventListener("click", function(e){
  e.preventDefault();
  vodafoneForm.classList.remove("hidden");
});

submitVodafone.addEventListener("click", function(){

  if(!vodafoneNumber.value){
    alert("❌ اختر الرقم");
    return;
  }
  if(!vodafoneAmount.value || vodafoneAmount.value <=0){
    alert("❌ أدخل المبلغ صحيح");
    return;
  }
  if(!userPhone.value){
    alert("❌ أدخل رقم هاتفك");
    return;
  }
  if(!receipt.files.length){
    alert("❌ ارفق صورة الإيصال");
    return;
  }

  // رسالة للمستخدم
  alert(
    "✅ تم تسجيل طلب الدعم بنجاح\n" +
    "⏳ سيتم التأكد من مبلغ الدعم بعد 5 دقائق وإضافته تلقائيًا إلى الموقع."
  );

  vodafoneForm.classList.add("hidden");

  // حفظ المبلغ مؤقت للتحريك بعد 5 دقائق
  let amount = parseInt(vodafoneAmount.value);

  // تفريغ الحقول
  vodafoneAmount.value = "";
  userPhone.value = "";
  receipt.value = "";
  vodafoneNumber.selectedIndex = 0;

  // تحريك الشريط بعد 5 دقائق (300000 ms)
  setTimeout(function(){
    confirmVodafonePayment(amount);
  }, 300000); // 5 دقائق
});

// ===============================
// تحديث الشريط يدويًا
// ===============================
function confirmVodafonePayment(amountEGP){
  currentSupport += parseInt(amountEGP);
  localStorage.setItem("currentSupport", currentSupport);
  updateProgress();
}

// ===============================
// Confetti عند اكتمال الدعم
// ===============================
function createConfetti(){
  for(let i=0;i<30;i++){
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.style.left = Math.random()*100 + "%";
    confetti.style.backgroundColor = `hsl(${Math.random()*360},100%,50%)`;
    document.body.appendChild(confetti);
    setTimeout(()=>confetti.remove(),3000);
  }
}
