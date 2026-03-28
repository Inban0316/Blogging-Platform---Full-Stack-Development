package com.examly.springapp.controller;

import com.examly.springapp.dto.CommentDto;
import com.examly.springapp.model.Comment;
import com.examly.springapp.service.CommentService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/posts/{postId}/comments")
@CrossOrigin(origins = "http://localhost:8081")
public class CommentController {

    private final CommentService commentService;

    public CommentController(CommentService commentService) {
        this.commentService = commentService;
    }

    @GetMapping
    public List<CommentDto> getCommentsByPost(@PathVariable Long postId) {
        return commentService.getCommentsByPostId(postId)
                .stream()
                .map(CommentDto::fromComment)
                .collect(Collectors.toList());
    }

    @PostMapping
    @PreAuthorize("hasRole('READER') or hasRole('AUTHOR') or hasRole('ADMIN')")
    public ResponseEntity<CommentDto> createComment(@PathVariable Long postId,
                                                   @Valid @RequestBody Map<String, String> request,
                                                   Authentication authentication) {
        String commentText = request.get("commentText");
        Comment comment = commentService.createComment(postId, commentText, authentication.getName());
        return ResponseEntity.status(201).body(CommentDto.fromComment(comment));
    }
}