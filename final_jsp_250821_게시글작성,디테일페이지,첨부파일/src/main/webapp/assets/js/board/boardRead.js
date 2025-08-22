document.addEventListener("DOMContentLoaded", () => {
  // 엘리먼트 선택
  const listBtn = document.querySelector(".list-btn");
  const modifyBtn = document.querySelector(".modify-btn");
  const deleteBtn = document.querySelector(".delete-btn");
  const submitBtn = document.querySelector(".submit-btn");
  const commentListEl = document.querySelector("#comment-list");

  //데이터 읽기(data- 속성 사용)
  const boardNumber  = listBtn?.dataset.boardNumber  ?? window.boardNumber;
  const memberNumber = listBtn?.dataset.memberNumber ?? window.memberNumber;

  console.log("확인 boardNumber :", boardNumber);
  console.log("확인 memberNumber :", memberNumber);

  // 이동 버튼
  listBtn?.addEventListener("click", () => {
    window.location.href = "/board/boardListOk.bo";
  });

  modifyBtn?.addEventListener("click", () => {
    if (!boardNumber) return alert("boardNumber가 없습니다");
    window.location.href = `/board/boardUpdate.bo?boardNumber=${encodeURIComponent(boardNumber)}`;
  });

  // ====== 게시글 삭제 ======
  deleteBtn?.addEventListener("click", async () => {
    if (!boardNumber) return alert("boardNumber가 없습니다");
    if (!confirm("정말 삭제하시겠습니까?")) return;

    try {
      const res = await fetch(`/board/boardDeleteOk.bo?boardNumber=${encodeURIComponent(boardNumber)}`, {
        method: "GET",
        headers: { "X-Requested-With": "XMLHttpRequest" },
      });
      if (!res.ok) throw new Error("삭제 요청 실패");

      alert("게시글이 삭제되었습니다.");
      window.location.href = "/board/boardListOk.bo";
    } catch (err) {
      console.error("게시글 삭제 실패 :", err);
      alert("게시글 삭제에 실패했습니다.");
    }
  });

  // ====== 댓글 작성 ======
  submitBtn?.addEventListener("click", async () => {
    const contentEl = document.querySelector("#content");
    const content = contentEl?.value.trim();

    if (!content) return alert("댓글 내용을 입력해주세요.");
    if (!boardNumber || !memberNumber) return alert("boardNumber 또는 memberNumber가 없습니다.");

    try {
      const response = await fetch("/reply/replyWriteOk.re", {
        method: "POST",
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "X-Requested-With": "XMLHttpRequest",
        },
        body: JSON.stringify({ boardNumber, memberNumber, replyContent: content }),
      });

      const result = await safeJson(response);
      if (result?.status === "success") {
        alert("댓글이 작성되었습니다.");
        if (contentEl) contentEl.value = "";
        await loadReplies();
      } else {
        alert("댓글 작성에 실패했습니다.");
      }
    } catch (error) {
      console.error("댓글 작성 실패:", error);
      alert("댓글 작성 중 오류가 발생했습니다.");
    }
  });
