package com.example.app.member;

import java.io.IOException;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.example.app.Execute;
import com.example.app.Result;
import com.example.app.dto.MemberDTO;
import com.example.app.member.dao.MemberDAO;

public class JoinOkController implements Execute{

	@Override
	public Result execute(HttpServletRequest request, HttpServletResponse response)
			throws ServletException, IOException {
		
		MemberDAO memberDAO = new MemberDAO();
		MemberDTO memberDTO = new MemberDTO();
		Result result = new Result();
		
		request.setCharacterEncoding("UTF-8");
		//회원정보 세팅
		memberDTO.setMemberId(request.getParameter("memberId"));
		memberDTO.setMemberPassword(request.getParameter("memberPassword"));
		memberDTO.setMemberName(request.getParameter("memberName"));
		memberDTO.setMemberAge(Integer.valueOf(request.getParameter("memberAge")));
		memberDTO.setMemberGender(request.getParameter("memberGender"));
		memberDTO.setMemberPhoneNumber(request.getParameter("memberPhoneNumber"));
		memberDTO.setMemberPostcode(request.getParameter("memberPostcode"));
		memberDTO.setMemberAddress(request.getParameter("memberAddress"));
		memberDTO.setMemberDetailAddr(request.getParameter("memberDetailAddr"));
		
		//DAO 호출
		memberDAO.join(memberDTO);
		
		
		result.setPath(request.getContextPath() + "/member/login.me");
		result.setRedirect(true);
		//		response.sendRedirect(request.getContextPath() + "/member/login.me");
		
		return result;
	}
	

}
