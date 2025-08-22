package com.example.app.dto;

public class ReplyListDTO {
	
//	CREATE table tbl_reply(
//		    reply_number NUMBER,
//		    reply_content varchar2(500), 
//		    reply_date DATE DEFAULT CURRENT_TIMESTAMP,
//		    reply_update_date DATE DEFAULT CURRENT_TIMESTAMP,
//		    board_number NUMBER, 
//		    member_number NUMBER,
//		    CONSTRAINT pk_reply PRIMARY key(reply_number),
//		    CONSTRAINT fk_reply_board FOREIGN key(board_number) REFERENCES tbl_board(board_number) ON DELETE CASCADE,
//		    CONSTRAINT fk_reply_member FOREIGN key(member_number) REFERENCES tbl_member(member_number) ON DELETE CASCADE
//		);
//
//		CREATE SEQUENCE seq_reply nocache nocycle;

	private int replyNumber;
	private String replyContent;
	private String replyDate;
	private String replyUpdateDate;
	private int boardNumber;
	private int memberNumber;
	private String memberId;

	public int getReplyNumber() {
		return replyNumber;
	}

	public void setReplyNumber(int replyNumber) {
		this.replyNumber = replyNumber;
	}

	public String getReplyContent() {
		return replyContent;
	}

	public void setReplyContent(String replyContent) {
		this.replyContent = replyContent;
	}

	public String getReplyDate() {
		return replyDate;
	}

	public void setReplyDate(String replyDate) {
		this.replyDate = replyDate;
	}

	public String getReplyUpdateDate() {
		return replyUpdateDate;
	}

	public void setReplyUpdateDate(String replyUpdateDate) {
		this.replyUpdateDate = replyUpdateDate;
	}

	public int getBoardNumber() {
		return boardNumber;
	}

	public void setBoardNumber(int boardNumber) {
		this.boardNumber = boardNumber;
	}

	public int getMemberNumber() {
		return memberNumber;
	}

	public void setMemberNumber(int memberNumber) {
		this.memberNumber = memberNumber;
	}

	public String getMemberId() {
		return memberId;
	}

	public void setMemberId(String memberId) {
		this.memberId = memberId;
	}

	@Override
	public String toString() {
		return "ReplyListDTO [replyNumber=" + replyNumber + ", replyContent=" + replyContent + ", replyDate="
				+ replyDate + ", replyUpdateDate=" + replyUpdateDate + ", boardNumber=" + boardNumber
				+ ", memberNumber=" + memberNumber + ", memberId=" + memberId + "]";
	}

}
