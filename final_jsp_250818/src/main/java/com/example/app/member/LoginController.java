package com.example.app.member;

import java.io.IOException;

import javax.servlet.ServletException;
import javax.servlet.http.Cookie;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.example.app.Execute;
import com.example.app.Result;

public class LoginController implements Execute{

	// 회원가입 처리가 완료된 후에 -> 로그인 페이지 열기.
	
	@Override
	public Result execute(HttpServletRequest request, HttpServletResponse response)
			throws ServletException, IOException {

		Result result = new Result();
		Cookie[] cookies = request.getCookies();
		
		if(cookies != null) {
			for(Cookie cookie : cookies) {
				if(cookie.getName().equals("memberId")) {
					request.setAttribute("memberId", cookie.getValue());
				}
			}
		}
		
		result.setPath("/app/member/login.jsp");
		result.setRedirect(false); // forward 처리하면?
		return result;

	}

	
}
