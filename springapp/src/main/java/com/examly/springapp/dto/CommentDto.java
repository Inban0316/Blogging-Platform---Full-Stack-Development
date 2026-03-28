package com.examly.springapp.dto;

import com.examly.springapp.model.Comment;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class CommentDto {
    private Long id;
    private String commentText;
    private LocalDateTime createdAt;
    private UserDto user;

    public static CommentDto fromComment(Comment comment) {
        CommentDto dto = new CommentDto();
        dto.setId(comment.getId());
        dto.setCommentText(comment.getCommentText());
        dto.setCreatedAt(comment.getCreatedAt());
        
        if (comment.getUser() != null) {
            UserDto userDto = new UserDto();
            userDto.setId(comment.getUser().getId());
            userDto.setName(comment.getUser().getName());
            dto.setUser(userDto);
        }
        
        return dto;
    }

    @Getter
    @Setter
    public static class UserDto {
        private Long id;
        private String name;
    }
}