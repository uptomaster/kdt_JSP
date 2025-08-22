<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c" %>
<!DOCTYPE html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>자유게시판</title>
    <link rel="stylesheet" href="../../assets/css/board/boardList.css" />
  </head>
  <body>
	  <jsp:include page="/header.jsp" />
    <!-- <header>
      <div class="header">
        <div class="header-left">
          <h1>자유게시판</h1>
        </div>
        <div class="header-right">
          <div class="btn-group">
            로그인 페이지 이동 처리
            <a href="#" class="login-btn">로그인</a>
            회원가입 페이지 이동 처리
            <a href="#" class="join-btn">회원가입</a>
          </div>
        </div>
      </div>
    </header> -->
    <div class="container">
      <div class="write-btn-wrap">
        <!-- 글쓰기 페이지 이동 처리 -->
        <a href="${pageContext.request.contextPath}/board/boardWrite.bo" class="write-btn">글쓰기</a>
      </div>

      <!-- 게시글 목록 -->
      <div class="board-list">
        <div class="board-header">
          <span class="no">번호</span>
          <span class="title">제목</span>
          <span class="author">작성자</span>
          <span class="date">날짜</span>
          <span class="hit">조회수</span>
        </div>
        <div class="board-row">
          <span class="no">1</span>
          <span class="title">첫 번째 게시글입니다.</span>
          <span class="author">홍길동</span>
          <span class="date">2025-08-16</span>
          <span class="hit">10</span>
        </div>
        <div class="board-row">
          <span class="no">2</span>
          <span class="title">두 번째 게시글입니다.</span>
          <span class="author">김철수</span>
          <span class="date">2025-08-17</span>
          <span class="hit">15</span>
        </div>
        <div class="board-row">
          <span class="no">3</span>
          <span class="title">세 번째 게시글입니다.</span>
          <span class="author">이영희</span>
          <span class="date">2025-08-18</span>
          <span class="hit">20</span>
        </div>
      </div>
      <!-- /게시글 목록 -->

      <div class="pagination">
        <ul>
          <!-- 페이징 처리 -->
          <li><a href="#" class="prev">&lt;</a></li>
          <li><a href="#" class="active">1</a></li>
          <li><a href="#">2</a></li>
          <li><a href="#">3</a></li>
          <li><a href="#">4</a></li>
          <li><a href="#">5</a></li>
          <li><a href="#" class="next">&gt;</a></li>
        </ul>
      </div>
    </div>
  </body>
</html>
