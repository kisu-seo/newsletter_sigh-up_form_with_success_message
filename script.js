/**
 * @file script.js
 * @description Newsletter Sign-up Form — 인터랙션 제어 모듈
 *
 * 책임 영역:
 *   1. 이메일 입력값 유효성 검사
 *   2. 유효성 실패 시 에러 UI 표시 및 복구
 *   3. 폼 제출 성공 시 성공 뷰로 전환 (showSuccessView)
 *   4. Dismiss 버튼 클릭 시 폼 뷰로 복귀 (resetToFormView)
 *   5. 입력 중 에러 상태 실시간 해제
 */


/* ============================================================
   DOM 요소 참조
   문서 로드 완료 후 한 번만 조회하여 전역 상수로 보관.
   이후 모든 함수는 이 상수를 재사용하여 DOM 접근 비용 최소화.
   ============================================================ */
const signupSection = document.getElementById('signup-section');   // 구독 폼 뷰
const successWrapper = document.getElementById('success-wrapper');  // 성공 메시지 뷰
const signupForm = document.getElementById('signup-form');       // <form> 요소
const emailInput = document.getElementById('email-input');       // 이메일 입력 필드
const emailError = document.getElementById('email-error');       // 에러 메시지 출력 영역
const userEmailDisplay = document.getElementById('user-email');        // 성공 화면 이메일 표시
const dismissBtn = document.getElementById('dismiss-btn');       // Dismiss 버튼


/* ============================================================
   유틸리티 함수
   ============================================================ */

/**
 * 이메일 주소 형식을 정규표현식으로 검사한다.
 * @description
 *   패턴: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
 *   - [^\s@]+ : 공백 및 @ 을 제외한 1개 이상의 문자 (로컬 파트, 도메인, TLD)
 *   - HTML spec의 email 검사보다 완화된 기준을 의도적으로 사용.
 *     (타입 오류 방지 수준의 검사; 실 서버 검증 별도 필요)
 * @param {string} email - 검사할 이메일 문자열 (trim 적용 후 전달 권장)
 * @returns {boolean} 유효한 형식이면 true, 아니면 false
 */
function isValidEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}


/**
 * 이메일 입력 필드에 에러 상태 UI를 적용한다.
 * @description
 *   - emailError에 메시지 삽입 (aria-live="assertive"로 스크린 리더 즉시 알림)
 *   - 입력 필드에 .is-error 클래스 추가 → CSS 에러 스타일 적용
 *   - aria-invalid="true" 설정 → 보조 기술에 유효하지 않은 필드임을 전달
 * @param {string} message - 표시할 에러 메시지
 * @returns {void}
 */
function showError(message) {
  emailError.textContent = message;
  emailInput.classList.add('is-error');
  emailInput.setAttribute('aria-invalid', 'true');
}


/**
 * 이메일 입력 필드의 에러 상태 UI를 초기화한다.
 * @description
 *   showError()의 역연산. 정상 상태로 완전히 복구.
 * @returns {void}
 */
function clearError() {
  emailError.textContent = '';
  emailInput.classList.remove('is-error');
  emailInput.removeAttribute('aria-invalid');
}


/* ============================================================
   뷰 전환 함수
   ============================================================ */

/**
 * 성공 화면으로 전환한다.
 * @description
 *   - 구독 폼 뷰를 hidden 속성으로 DOM에서 숨김
 *   - 성공 메시지 뷰를 hidden 속성 제거로 표시
 *   - 성공 화면 내 이메일 영역에 입력값 삽입
 *   - dismissBtn으로 포커스 이동 (키보드·스크린 리더 접근성)
 * @param {string} email - 성공 화면에 표시할 이메일 주소
 * @returns {void}
 */
function showSuccessView(email) {
  userEmailDisplay.textContent = email;
  signupSection.setAttribute('hidden', '');
  successWrapper.removeAttribute('hidden');
  dismissBtn.focus();
}


/**
 * 폼 화면으로 복귀하고 초기 상태로 리셋한다.
 * @description
 *   - 성공 메시지 뷰를 hidden 속성으로 숨김
 *   - 구독 폼 뷰를 표시
 *   - 입력값 및 에러 상태 초기화
 *   - emailInput으로 포커스 이동 (키보드·스크린 리더 접근성)
 * @returns {void}
 */
function resetToFormView() {
  successWrapper.setAttribute('hidden', '');
  signupSection.removeAttribute('hidden');
  emailInput.value = '';
  clearError();
  emailInput.focus();
}


/* ============================================================
   이벤트 리스너
   ============================================================ */

/**
 * 폼 제출 이벤트 핸들러.
 * 브라우저 기본 제출 동작을 차단하고 클라이언트 측 유효성 검사를 수행.
 * 검사 통과 시 showSuccessView()를 호출하여 뷰를 전환.
 */
signupForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const emailValue = emailInput.value.trim();

  if (emailValue === '') {
    showError('Email required');
    return;
  }

  if (!isValidEmail(emailValue)) {
    showError('Valid email required');
    return;
  }

  clearError();
  showSuccessView(emailValue);
});


/**
 * Dismiss 버튼 클릭 이벤트 핸들러.
 * resetToFormView()를 직접 참조하여 뷰를 폼 화면으로 복귀.
 */
dismissBtn.addEventListener('click', resetToFormView);


/**
 * 이메일 입력 실시간 이벤트 핸들러.
 * 에러 상태에서 사용자가 입력을 시작하면 즉시 에러 UI를 해제.
 * 에러가 없는 경우에는 불필요한 clearError() 호출을 방지.
 */
emailInput.addEventListener('input', function () {
  if (emailInput.classList.contains('is-error')) {
    clearError();
  }
});
