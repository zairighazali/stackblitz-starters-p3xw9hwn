// Ambil masa mula dari timer.js
let quizStart = window.quizStartTime || Date.now();
    
    
    //Jawapan 1
    function checkAnswer() {
      const answer = document.getElementById('answer-input').value.trim().toLowerCase();
      const result = document.getElementById('result');
      const nextBtn = document.getElementById('nextBtn');
      

      if (answer.toLowerCase() === "16") { // ubah ikut jawapan sebenar
        nextBtn.style.display = "block";
        document.getElementById("result").innerHTML = `✅ Betul! Awak Hebat! <br>
        <img src="betul.gif" alt="" width="120"/>`;
        nextBtn.style.display = "inline-block";;
      } else {
        document.getElementById("result").innerHTML = `❌ Salah... Cuba lagi! <br>
        <img src="salah.gif" alt="" width="120"/>` ;
        nextBtn.style.display = "none";
      }
    }

    function goNext1() {
      window.location.href = "soalan2.html"; // tukar ke soalan2.html kalau belum last
    }


    //Jawapan 2
    function checkAnswer2() {
      const answer = document.getElementById('answer-input-2').value.trim().toLowerCase();
      const result = document.getElementById('result');
      const nextBtn = document.getElementById('nextBtn');
    

      if (answer.toLowerCase() === "72") { // ubah ikut jawapan sebenar
        nextBtn.style.display = "block";
        document.getElementById("result").innerHTML = `✅ Betul! Awak Hebat! <br>
        <img src="betul.gif" alt="" width="120"/>`;
        nextBtn.style.display = "inline-block";;
      } else {
        document.getElementById("result").innerHTML = `❌ Salah... Cuba lagi! <br>
        <img src="salah.gif" alt="" width="120"/>` ;
        nextBtn.style.display = "none";
      }
    }

    function goNext2() {
      window.location.href = "soalan3.html"; // tukar ke soalan2.html kalau belum last
    }

    //Jawapan 3
    function checkAnswer3() {
      const answer = document.getElementById('answer-input-3').value.trim().toLowerCase();
      const result = document.getElementById('result');
      const nextBtn = document.getElementById('nextBtn');
    

      if (answer.toLowerCase() === "24") { // ubah ikut jawapan sebenar
        nextBtn.style.display = "block";
        document.getElementById("result").innerHTML = `✅ Betul! Awak Hebat! <br>
        <img src="betul.gif" alt="" width="120"/>`;
        nextBtn.style.display = "inline-block";;
      } else {
        document.getElementById("result").innerHTML = `❌ Salah... Cuba lagi! <br>
        <img src="salah.gif" alt="" width="120"/>` ;
        nextBtn.style.display = "none";
      }
    }

    function goNext3() {
      window.location.href = "soalan4.html"; // tukar ke soalan2.html kalau belum last
    }


    //Jawapan 4
    function checkAnswer4() {
      const answer = document.getElementById('answer-input-4').value.trim().toLowerCase();
      const result = document.getElementById('result');
      const nextBtn = document.getElementById('nextBtn');
    

      if (answer.toLowerCase() === "45") { // ubah ikut jawapan sebenar
        nextBtn.style.display = "block";
        document.getElementById("result").innerHTML = `✅ Betul! Awak Hebat! <br>
        <img src="betul.gif" alt="" width="120"/>`;
        nextBtn.style.display = "inline-block";;
      } else {
        document.getElementById("result").innerHTML = `❌ Salah... Cuba lagi! <br>
        <img src="salah.gif" alt="" width="120"/>` ;
        nextBtn.style.display = "none";
      }
    }

    function goNext4() {
      window.location.href = "soalan5.html"; // tukar ke soalan2.html kalau belum last
    }


    //Jawapan 5
    function checkAnswer5() {
      const answer = document.getElementById('answer-input-5').value.trim().toLowerCase();
      const result = document.getElementById('result');
      const nextBtn = document.getElementById('nextBtn');
    

      if (answer.toLowerCase() === "42") { // ubah ikut jawapan sebenar
        nextBtn.style.display = "block";
        document.getElementById("result").innerHTML = `✅ Betul! Awak Hebat! <br>
        <img src="betul.gif" alt="" width="120"/>`;
        nextBtn.style.display = "inline-block";;
      } else {
        document.getElementById("result").innerHTML = `❌ Salah... Cuba lagi! <br>
        <img src="salah.gif" alt="" width="120"/>` ;
        nextBtn.style.display = "none";
      }
    }

    function goNext5() {
      window.location.href = "soalan6.html"; // tukar ke soalan2.html kalau belum last
    }



    //Jawapan 6
    function checkAnswer6() {
      const answer = document.getElementById('answer-input-6').value.trim().toLowerCase();
      const result = document.getElementById('result');
      const nextBtn = document.getElementById('nextBtn');
    

      if (answer.toLowerCase() === "100") { // ubah ikut jawapan sebenar
        nextBtn.style.display = "block";
        document.getElementById("result").innerHTML = `✅ Betul! Awak Hebat! <br>
        <img src="betul.gif" alt="" width="120"/>`;
        nextBtn.style.display = "inline-block";;
      } else {
        document.getElementById("result").innerHTML = `❌ Salah... Cuba lagi! <br>
        <img src="salah.gif" alt="" width="120"/>` ;
        nextBtn.style.display = "none";
      }
    }

    function goNext6() {
      window.location.href = "soalan7.html"; // tukar ke soalan2.html kalau belum last
    }



    //Jawapan 7
    function checkAnswer7() {
      const answer = document.getElementById('answer-input-7').value.trim().toLowerCase();
      const result = document.getElementById('result');
      const nextBtn = document.getElementById('nextBtn');
    

      if (answer.toLowerCase() === "48") { // ubah ikut jawapan sebenar
        nextBtn.style.display = "block";
        document.getElementById("result").innerHTML = `✅ Betul! Awak Hebat! <br>
        <img src="betul.gif" alt="" width="120"/>`;
        nextBtn.style.display = "inline-block";;
      } else {
        document.getElementById("result").innerHTML = `❌ Salah... Cuba lagi! <br>
        <img src="salah.gif" alt="" width="120"/>` ;
        nextBtn.style.display = "none";
      }
    }

    function goNext7() {
      window.location.href = "soalan8.html"; // tukar ke soalan2.html kalau belum last
    }


    //Jawapan 8
    function checkAnswer8() {
      const answer = document.getElementById('answer-input-8').value.trim().toLowerCase();
      const result = document.getElementById('result');
      const nextBtn = document.getElementById('nextBtn');
    

      if (answer.toLowerCase() === "12") { // ubah ikut jawapan sebenar
        nextBtn.style.display = "block";
        document.getElementById("result").innerHTML = `✅ Betul! Awak Hebat! <br>
        <img src="betul.gif" alt="" width="120"/>`;
        nextBtn.style.display = "inline-block";;
      } else {
        document.getElementById("result").innerHTML = `❌ Salah... Cuba lagi! <br>
        <img src="salah.gif" alt="" width="120"/>` ;
        nextBtn.style.display = "none";
      }
    }

    function goNext8() {
      window.location.href = "soalan9.html"; // tukar ke soalan2.html kalau belum last
    }


    //Jawapan 9
    function checkAnswer9() {
      const answer = document.getElementById('answer-input-9').value.trim().toLowerCase();
      const result = document.getElementById('result');
      const nextBtn = document.getElementById('nextBtn');
    

      if (answer.toLowerCase() === "64") { // ubah ikut jawapan sebenar
        nextBtn.style.display = "block";
        document.getElementById("result").innerHTML = `✅ Betul! Awak Hebat! <br>
        <img src="betul.gif" alt="" width="120"/>`;
        nextBtn.style.display = "inline-block";;
      } else {
        document.getElementById("result").innerHTML = `❌ Salah... Cuba lagi! <br>
        <img src="salah.gif" alt="" width="120"/>` ;
        nextBtn.style.display = "none";
      }
    }

    function goNext9() {
      window.location.href = "soalan10.html"; // tukar ke soalan2.html kalau belum last
    }


    //Jawapan 10
    function checkAnswer10() {
      const answer = document.getElementById('answer-input-10').value.trim().toLowerCase();
      const result = document.getElementById('result');
      const nextBtn = document.getElementById('nextBtn');
    

      if (answer.toLowerCase() === "1904") { // ubah ikut jawapan sebenar
        nextBtn.style.display = "block";
        document.getElementById("result").innerHTML = `✅ Betul! Awak Hebat! <br>
        <img src="betul.gif" alt="" width="120"/>`;
        nextBtn.style.display = "inline-block";;
      } else {
        document.getElementById("result").innerHTML = `❌ Salah... Cuba lagi! <br>
        <img src="salah.gif" alt="" width="120"/>` ;
        nextBtn.style.display = "none";
      }
    }

    function goNext10() {
      window.location.href = "result.html"; // tukar ke soalan2.html kalau belum last
    }