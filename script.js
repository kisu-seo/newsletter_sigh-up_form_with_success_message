/**
 * script.js — 뉴스레터 구독 폼 JavaScript
 * 
 * 담당 역할:
 * 1. 이메일 유효성 검사 (Validation)
 * 2. 에러 상태 UI 표시/제거
 * 3. 구독 폼 ↔ 성공 메시지 화면 전환
 * 4. Dismiss 버튼으로 초기화 후 폼으로 복귀
 */


/* ============================================================
   DOM 요소 참조 저장
   비유: "리모컨 버튼처럼, 나중에 자주 사용할 HTML 요소들을
         변수에 담아두면 매번 찾지 않아도 돼요."
   ============================================================ */

// [구독 폼 섹션]: HTML 에서 id="signup-section" 인 요소
const signupSection = document.getElementById('signup-section');

// [성공 메시지 섹션]: HTML 에서 id="success-section" 인 요소
const successSection = document.getElementById('success-section');

// [폼 자체]: HTML 에서 id="signup-form" 인 <form> 요소
const signupForm = document.getElementById('signup-form');

// [이메일 입력칸]: HTML 에서 id="email-input" 인 <input> 요소
const emailInput = document.getElementById('email-input');

// [에러 메시지 span]: HTML 에서 id="email-error" 인 <span> 요소
const emailError = document.getElementById('email-error');

// [성공 화면 이메일 표시]: HTML 에서 id="user-email" 인 <strong> 요소
const userEmailDisplay = document.getElementById('user-email');

// [Dismiss 버튼]: HTML 에서 id="dismiss-btn" 인 <button> 요소
const dismissBtn = document.getElementById('dismiss-btn');


/* ============================================================
   이메일 유효성 검사 함수 (Validation Function)
   비유: "우체부가 주소를 확인하듯, 입력된 이메일이
         올바른 주소 형식인지 검사하는 함수예요."

   정규표현식(RegEx) 설명:
   /^[^\s@]+@[^\s@]+\.[^\s@]+$/
   - ^          : 문자열의 시작
   - [^\s@]+    : 공백(\s)과 @가 아닌 문자가 1개 이상 (예: "hello")
   - @          : @ 기호 반드시 포함
   - [^\s@]+    : @뒤에도 공백과 @가 아닌 문자 1개 이상 (예: "company")
   - \.         : 점(.) 기호 반드시 포함
   - [^\s@]+    : 점 뒤에도 공백과 @가 아닌 문자 1개 이상 (예: "com")
   - $          : 문자열의 끝
   → 결과: "hello@company.com" 같은 형식만 통과!
   ============================================================ */
function isValidEmail(email) {
  // 이메일 형식을 검사하는 정규표현식 패턴
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  // .test() 메서드: 패턴이 문자열과 일치하면 true, 아니면 false 반환
  return emailPattern.test(email);
}


/* ============================================================
   에러 상태 표시 함수 (Show Error)
   비유: "신호등을 빨간불로 바꾸는 것처럼,
         잘못된 입력을 빨간색으로 표시해요."
   ============================================================ */
function showError(message) {
  // 에러 메시지 텍스트를 <span id="email-error"> 안에 삽입
  emailError.textContent = message;
  
  // 입력칸에 에러 스타일 클래스 추가 (빨간 테두리 + 배경)
  emailInput.classList.add('is-error');
  
  // 스크린 리더에게 "이 입력칸의 값이 올바르지 않습니다"라고 알림
  emailInput.setAttribute('aria-invalid', 'true');
}


/* ============================================================
   에러 상태 제거 함수 (Clear Error)
   비유: "신호등을 다시 초록불로 바꾸는 것처럼,
         에러 표시를 제거하고 정상 상태로 돌려요."
   ============================================================ */
function clearError() {
  // 에러 메시지 텍스트 비우기
  emailError.textContent = '';
  
  // 에러 스타일 클래스 제거
  emailInput.classList.remove('is-error');
  
  // aria-invalid 속성 제거 (스크린 리더에게 정상 상태임을 알림)
  emailInput.removeAttribute('aria-invalid');
}


/* ============================================================
   폼 제출 이벤트 처리 (Form Submit Handler)
   비유: "구독 버튼을 누르는 행위를 감지하고,
         '검사 → 성공/에러 처리' 흐름을 실행해요."
   ============================================================ */
signupForm.addEventListener('submit', function(event) {
  
  // 브라우저 기본 폼 제출 동작 차단 (페이지 새로고침 방지)
  // 비유: "Submit 버튼을 눌렀을 때 페이지가 리로드되는 건 우리가 원하는 게 아니므로,
  //        브라우저한테 '잠깐, 내가 처리할게'라고 말하는 것"
  event.preventDefault();
  
  // 입력칸의 현재 값을 가져와서 양쪽 공백 제거 (.trim())
  // 비유: "사용자가 " hello@test.com " 처럼 앞뒤에 공백을 넣어도 무시하기"
  const emailValue = emailInput.value.trim();
  
  
  /* ---- 유효성 검사 로직 ---- */
  
  // [검사 1] 입력칸이 비어있는 경우
  if (emailValue === '') {
    showError('Email required');
    return; // 함수 여기서 종료 (아래 코드 실행 안 함)
  }
  
  // [검사 2] 이메일 형식이 올바르지 않은 경우
  if (!isValidEmail(emailValue)) {
    showError('Valid email required');
    return; // 함수 여기서 종료
  }
  
  
  /* ---- 유효성 검사 통과! → 성공 화면으로 전환 ---- */
  
  // 혹시 이전에 에러가 있었다면 초기화
  clearError();
  
  // 성공 화면에 사용자 이메일 표시
  // 비유: "영수증에 주문한 사람 이름을 적어주는 것처럼,
  //        성공 메세지에 사용자의 이메일을 직접 보여줘요."
  userEmailDisplay.textContent = emailValue;
  
  // [화면 전환 1] 구독 폼 섹션 숨기기
  // hidden 속성 추가 → display: none 효과 (CSS의 [hidden] 규칙 적용)
  signupSection.setAttribute('hidden', '');
  
  // [화면 전환 2] 성공 메시지 섹션 보이기
  // hidden 속성 제거 → 요소가 다시 화면에 나타남
  successSection.removeAttribute('hidden');
  
  // 성공 화면의 첫 번째 포커스 가능한 요소 (Dismiss 버튼)로 포커스 이동
  // 비유: "책의 다음 페이지를 펼치면 자동으로 첫 줄을 가리키듯,
  //        성공 화면으로 넘어가면 버튼으로 포커스를 이동시켜요."
  // → 스크린 리더 사용자가 성공 화면을 즉시 인식할 수 있게 됨
  dismissBtn.focus();
});


/* ============================================================
   Dismiss 버튼 클릭 이벤트 처리
   비유: "되감기 버튼처럼, 클릭하면 처음 상태로 돌아가요."
   ============================================================ */
dismissBtn.addEventListener('click', function() {
  
  // [화면 전환 1] 성공 메시지 숨기기
  successSection.setAttribute('hidden', '');
  
  // [화면 전환 2] 구독 폼 다시 보이기
  signupSection.removeAttribute('hidden');
  
  // 입력칸 값 초기화 (사용자가 입력했던 이메일 지우기)
  emailInput.value = '';
  
  // 혹시 남아있는 에러 상태도 초기화
  clearError();
  
  // 폼의 이메일 입력칸으로 포커스 다시 이동
  // → 사용자가 바로 새 이메일을 입력할 수 있도록 편의 제공
  emailInput.focus();
});


/* ============================================================
   실시간 에러 제거 (입력 중 에러 해소)
   비유: "운전 중 빨간불이 켜졌지만, 차를 올바른 방향으로
         돌리면 빨간불이 꺼지는 것처럼,
         사용자가 입력을 수정하기 시작하면 에러 표시를 바로 제거해요."
   ============================================================ */
emailInput.addEventListener('input', function() {
  // 사용자가 입력칸에 타이핑을 시작하면 에러 상태 즉시 제거
  // (에러 메시지가 너무 오래 남아있으면 불편하므로)
  if (emailInput.classList.contains('is-error')) {
    clearError();
  }
});
