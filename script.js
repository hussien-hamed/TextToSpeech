let speech = new SpeechSynthesisUtterance();
let voices = [];
let voiceSelect = document.querySelector("select");

// تحميل الأصوات
function loadVoices() {
  voices = window.speechSynthesis.getVoices();

  // تفريغ القائمة قبل إضافة الأصوات
  voiceSelect.innerHTML = "";

  voices.forEach((voice, index) => {
    let option = document.createElement("option");
    option.value = index;
    option.textContent = `${voice.name} (${voice.lang})`;
    voiceSelect.appendChild(option);
  });

  // تحديد صوت افتراضي
  if (voices.length > 0) {
    speech.voice = voices[0];
  }
}

window.speechSynthesis.onvoiceschanged = loadVoices;

// تغيير الصوت من القائمة
voiceSelect.addEventListener("change", () => {
  speech.voice = voices[voiceSelect.value];
});

// عند الضغط على زر القراءة
document.querySelector("button").addEventListener("click", () => {
  // إيقاف الصوت الحالي إذا كان يشتغل
  window.speechSynthesis.cancel();

  speech.text = document.querySelector("textarea").value;

  if (speech.text.trim() === "") return; // منع التشغيل بدون نص

  window.speechSynthesis.speak(speech);
});
