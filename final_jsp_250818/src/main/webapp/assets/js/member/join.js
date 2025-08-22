document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("joinForm") || document.querySelector("form");
  const base = (form && form.dataset.contextPath) ? form.dataset.contextPath : ""; // ★ 전역 없이 읽기

  const idInput = document.getElementById("id");
  const passwordInput = document.getElementById("password");
  const passwordConfirmInput = document.getElementById("passwordConfirm");
  const sendSMSBtn = document.getElementById("sendSMSBtn");
  const phoneNumberInput = document.getElementById("phoneNumber");
  const verificationCodeInput = document.getElementById("verificationCode");
  const agreeCheckbox = document.getElementById("agree");

  const checkIdMsg = document.getElementById("check-id-msg");
  const checkPwMsg = document.getElementById("check-pw-msg");
  const checkPwConfirmMsg = document.getElementById("check-pw-confirm-msg");
  const verificationStatus = document.getElementById("verification-status");

  // ===== 아이디 중복 검사 =====
  idInput.addEventListener("change", function () {
    const memberId = idInput.value.trim();
    if (!memberId) {
      checkIdMsg.textContent = "아이디를 입력해주세요.";
      checkIdMsg.style.color = "red";
      return;
    }
    fetch(`${base}/member/checkIdOk.me?memberId=${encodeURIComponent(memberId)}`, {
      headers: { "Accept": "application/json" }
    })
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(data => {
        if (data.available) {
          checkIdMsg.textContent = "사용 가능한 아이디입니다.";
          checkIdMsg.style.color = "green";
        } else {
          checkIdMsg.textContent = "이미 사용 중인 아이디입니다.";
          checkIdMsg.style.color = "red";
        }
      })
      .catch(() => {
        checkIdMsg.textContent = "아이디 중복 검사 중 오류가 발생했습니다.";
        checkIdMsg.style.color = "red";
      });
  });

  // ===== 비밀번호 유효성/일치 =====
  const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

  passwordInput.addEventListener("blur", function () {
    const pw = passwordInput.value.trim();
    if (passwordRegex.test(pw)) {
      checkPwMsg.textContent = "사용 가능한 비밀번호입니다.";
      checkPwMsg.style.color = "green";
    } else {
      checkPwMsg.textContent = "비밀번호는 영문, 숫자, 특수문자를 포함하여 8자 이상 입력해야 합니다.";
      checkPwMsg.style.color = "red";
    }
  });

  passwordConfirmInput.addEventListener("blur", function () {
    const pw = passwordInput.value.trim();
    const pw2 = passwordConfirmInput.value.trim();
    if (pw && pw === pw2) {
      checkPwConfirmMsg.textContent = "비밀번호가 일치합니다.";
      checkPwConfirmMsg.style.color = "green";
    } else {
      checkPwConfirmMsg.textContent = "비밀번호가 일치하지 않습니다.";
      checkPwConfirmMsg.style.color = "red";
    }
  });
  
  // ===== SMS 발송 (임시 인증번호 생성) =====
  let tempCode = "";   // 임시 발급 코드 저장할 변수

  sendSMSBtn.addEventListener("click", function () {
    const phoneNumber = phoneNumberInput.value.trim();
    if (!phoneNumber) {
      alert("핸드폰 번호를 입력해주세요.");
      return;
    }

    // 6자리 난수 생성
    tempCode = String(Math.floor(100000 + Math.random() * 900000));
    console.log("임시 인증번호:", tempCode); // 콘솔 확인용

    verificationCodeInput.disabled = false;
    verificationStatus.textContent = "임시 인증번호(6자리)가 발급되었습니다.";
    verificationStatus.style.color = "green";

    alert("임시 인증번호는 [" + tempCode + "] 입니다.");
  });

  // ===== 인증번호 확인 (서버 대신 로컬 비교) =====
  verificationCodeInput.addEventListener("blur", function () {
    const code = verificationCodeInput.value.trim();
    if (!code) {
      verificationStatus.textContent = "인증번호를 입력해주세요.";
      verificationStatus.style.color = "red";
      return;
    }

    if (code === tempCode) {
      verificationStatus.textContent = "인증에 성공했습니다.";
      verificationStatus.style.color = "green";
      verificationCodeInput.dataset.verified = "true";
    } else {
      verificationStatus.textContent = "인증번호가 일치하지 않습니다.";
      verificationStatus.style.color = "red";
      verificationCodeInput.dataset.verified = "false";
    }
  });

 /* // ===== SMS 발송 =====
  sendSMSBtn.addEventListener("click", function () {
    const phoneNumber = phoneNumberInput.value.trim();
    if (!phoneNumber) {
      alert("핸드폰 번호를 입력해주세요.");
      return;
    }

    fetch(`${base}/member/sendSMS.me`, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8", "Accept": "application/json" },
      body: JSON.stringify({ phoneNumber })
    })
      .then(r => {
        if (!r.ok) throw new Error(r.status);
        const ct = r.headers.get("Content-Type") || "";
        return ct.includes("application/json") ? r.json() : { ok: true };
      })
      .then(data => {
        const ok = typeof data.ok === "boolean" ? data.ok : true;
        if (오케이) {
          verificationCodeInput.disabled = false;
          verificationStatus.textContent = "인증번호가 발송되었습니다.";
          verificationStatus.style.color = "green";
        } else {
          verificationStatus.textContent = "발송 실패. 잠시 후 다시 시도하세요.";
          verificationStatus.style.color = "red";
        }
      })
      .catch(() => {
        alert("인증번호 발송 중 오류가 발생했습니다.");
      });
  });

  // ===== 인증번호 확인 =====
  verificationCodeInput.addEventListener("blur", function () {
    const code = verificationCodeInput.value.trim();
    if (!code) {
      verificationStatus.textContent = "인증번호를 입력해주세요.";
      verificationStatus.style.color = "red";
      return;
    }
    fetch(`${base}/member/verifyCode.me`, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8", "Accept": "application/json" },
      body: JSON.stringify({ code, phoneNumber: phoneNumberInput.value.trim() })
    })
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(data => {
        if (data.success) {
          verificationStatus.textContent = "인증에 성공했습니다.";
          verificationStatus.style.color = "green";
          verificationCodeInput.dataset.verified = "true";
        } else {
          verificationStatus.textContent = "인증번호가 일치하지 않습니다.";
          verificationStatus.style.color = "red";
          verificationCodeInput.dataset.verified = "false";
        }
      })
      .catch(() => {
        verificationStatus.textContent = "인증 처리 중 오류가 발생했습니다.";
        verificationStatus.style.color = "red";
      });
  });*/
  // ====== 카카오 우편번호 ======
  const searchBtn = document.getElementById("searchPostcodeBtn");
  if (searchBtn) {
    searchBtn.addEventListener("click", function () {
      new daum.Postcode({
        oncomplete: function (data) {
          // 1) 우편번호
          document.getElementById("postcode").value = data.zonecode || "";

          // 2) 메인 주소(도로명 또는 지번 한 칸만)
          //    - 참고항목(동/건물명)은 괄호로 덧붙임
          var isRoad = data.userSelectedType === "R";
          var base   = isRoad ? (data.roadAddress || "") : (data.jibunAddress || "");
          var extra  = "";

          if (isRoad) {
            if (data.bname && /[동|로|가]$/.test(data.bname)) extra += data.bname;
            if (data.buildingName && data.apartment === "Y") {
              extra += (extra ? ", " : "") + data.buildingName;
            }
          }

          var main = base + (extra ? " (" + extra + ")" : "");
          document.getElementById("mainAddress").value = main;

          // 3) 상세주소 포커스
          document.getElementById("detailAddress").focus();
        }
      }).open({ popupTitle: "우편번호 검색" });
    });
  }

  // ===== 제출 전 체크 =====
  form.addEventListener("submit", function (e) {
    const agree = document.getElementById("agree");
    if (!agree.checked) {
      e.preventDefault();
      alert("약관에 동의해주세요.");
      return;
    }
    if (verificationCodeInput.dataset.verified !== "true") {
      e.preventDefault();
      alert("휴대폰 인증을 완료해주세요.");
      verificationCodeInput.focus();
      return;
    }
  });
});