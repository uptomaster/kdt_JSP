package com.example.app.member.dao;

import org.apache.ibatis.session.SqlSession;

import com.example.app.dto.MemberDTO;
import com.example.config.MyBatisConfig;

public class MemberDAO { // DAO는 mapper.xml의 쿼리문을 실행하는 파일
   SqlSession sqlSession;

   public MemberDAO() {
      sqlSession = MyBatisConfig.getSqlSessionFactory().openSession(true);
   }

   // 회원가입 메소드
   public void join(MemberDTO memberDTO) {
      // insert의 반환타입은 int타입이다
      // 정상처리되면 1을 반환함
      // 쿼리에 영향받은 행의 수를 반환함
      sqlSession.insert("member.join", memberDTO);
   }

   // 아이디 중복체크 메소드
   public boolean checkId(String memberId) {
      return (Integer) sqlSession.selectOne("member.checkId", memberId) < 1;
   }

   // 로그인 메소드
   public int login(MemberDTO memberDTO) {
	   Integer memberNumber = sqlSession.selectOne("member.login", memberDTO);
	   return memberNumber == null ? -1 : memberNumber; // NullPointerException 방지
   }
   
}
