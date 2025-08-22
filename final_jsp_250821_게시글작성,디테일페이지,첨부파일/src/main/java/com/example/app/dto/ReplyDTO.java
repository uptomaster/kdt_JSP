package com.example.app.dto;

public class ReplyDTO {
//	reply_number NUMBER,
//	reply_content varchar2(500), 
//	reply_date DATE DEFAULT CURRENT_TIMESTAMP,
//	board_number NUMBER, 
//	member_number NUMBER,
//	CONSTRAINT pk_reply PRIMARY key(reply_number),
//	CONSTRAINT fk_reply_board FOREIGN key(board_number) REFERENCES tbl_board(board_number) ON DELETE CASCADE,
//	CONSTRAINT fk_reply_member FOREIGN key(member_number) REFERENCES tbl_member(member_number) ON DELETE CASCADE

	private int replyNumber;
	private String replyContent;
	private String replyDate;
	private int boardNumber;
	private int memberNumber;
}
