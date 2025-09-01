package com.examly.springapp.Service;

import org.springframework.stereotype.Service;

import com.examly.springapp.Repo.CommentRepository;
import com.examly.springapp.Model.Comment;

import java.util.List;

@Service
public class CommentService {

    private final CommentRepository commentRepository;

    public CommentService(CommentRepository commentRepository) {
        this.commentRepository = commentRepository;
    }

    // Add comment
    public Comment addComment(Comment comment) {
        return commentRepository.save(comment);
    }

    // Get all comments
    public List<Comment> getAllComments() {
        return commentRepository.findAll();
    }

    // Get comments by postId
    public List<Comment> getCommentsByPost(Long postId) {
        return commentRepository.findAll()
                .stream()
                .filter(c -> c.getPost().getId().equals(postId))
                .toList();
    }

    // Update comment
    public Comment updateComment(Long id, Comment commentDetails) {
        Comment comment = commentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Comment not found"));
        comment.setCommentText(commentDetails.getCommentText());
        return commentRepository.save(comment);
    }

    // Delete comment
    public void deleteComment(Long id) {
        commentRepository.deleteById(id);
    }
}