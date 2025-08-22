//DOM 요소 가져오기
const fileInput = document.getElementById('file');
const fileList = document.querySelector('.file-list');
const cntElement = document.querySelector('.cnt');
const cancelButton = document.querySelector('.cancle-btn');
const writeForm = document.getElementById('write-form');

//파일 첨부 미리보기 및 관리 핸들러
fileInput.addEventListener('change', (e) => {
   const files = e.target.files;
   
   //기존 미리보기 초기화
   fileList.innerHTML = '';
   
   //파일이 1개를 초과하는 경우 초기화하고 경고창 띄우기
   if(files.length > 1){
      const dataTransfer = new DataTransfer();
      fileInput.files = dataTransfer.files;
      alert("파일은 최대 1개까지만 첨부가 가능합니다");
      cntElement.textContent = 0;
      return;
   }
   
   // 선택된 파일 순회하며 미리보기 생성
   for(let i = 0; i <files.length; i++){
      const file = files[i];
      const src = URL.createObjectURL(file);
      const listItem = document.createElement('li');
      listItem.innerHTML = `
         <div class="show-img-box">
            <img src="${src}" alt="${file.name}">
         </div>
         <div class="btn-box">
            <button type='button' class='img-cancel-btn' data-name='${file.name}'>삭제</button>
         </div>      
      `;
      fileList.appendChild(listItem);
   }
   
   //파일 개수 업데이트
   cntElement.textContent=files.length;
   
   //새로 생성된 삭제 버튼에 클릭 이벤트 리스너
   const cancelButtons = document.querySelectorAll('.img-cancel-btn');
   cancelButtons.forEach(button => {
      button.addEventListener('click', (e) => {
         const fileName = e.target.dataset.name;
         const currentFiles = fileInput.files;
         const dataTransfer =  new DataTransfer();
         
         //삭제할 파일을 제외하고 새로운 FileList 생성
         for(let i = 0 ; i < currentFiles.length; i++){
            if(currentFiles[i].name !== fileName){
               dataTransfer.items.add(currentFiles[i]);
            }
         }
         
         //파일 입력(input)의 files 속성을 업데이트
         fileInput.files = dataTransfer.files;
         
         //DOM 에서 미리보기 요소 제거
         e.target.closest('li').remove();
         
         //파일 개수 업데이트
         cntElement.textContent = fileInput.files.length;
      });
   });
});

//취소 버튼 클릭 핸들러
cancelButton.addEventListener('click', () => {
   window.location.href='/board/boardListOk.bo';
});







/*const fileInput = document.querySelector('#file');
const fileList = document.querySelector('.file-list');
const submitBtn = document.querySelector('.submit-btn');

// 파일 선택 시 파일 목록 추가
fileInput.addEventListener('change', (e) => {
  const files = e.target.files;

  for (let i = 0; i < files.length; i++) {
    const li = document.createElement('li');
    li.textContent = files[i].name;
    fileList.appendChild(li);
  }
});

// 폼 제출 시 파일 유효성 검사
submitBtn.addEventListener('click', (e) => {
  e.preventDefault();

  const files = fileInput.files;

  for (let i = 0; i < files.length; i++) {
    if (!validateFile(files[i].name)) {
      alert('올바른 파일 형식이 아닙니다.');
      return;
    }
  }

  // TODO: 서버로 폼 데이터 전송
});

// 파일 유효성 검사 함수
function validateFile(fileName) {
  const allowedExtensions = /(\.jpg|\.jpeg|\.png|\.gif)$/i;
  return allowedExtensions.exec(fileName);
}
*/