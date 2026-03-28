package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.BlogPost;
import com.examly.springapp.model.Comment;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.CommentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CommentService {

    private final CommentRepository commentRepository;
    private final UserService userService;
    private final BlogPostService blogPostService;

    public CommentService(CommentRepository commentRepository, 
                         UserService userService, 
                         BlogPostService blogPostService) {
        this.commentRepository = commentRepository;
        this.userService = userService;
        this.blogPostService = blogPostService;
    }

    public List<Comment> getCommentsByPostId(Long postId) {
        return commentRepository.findByPostIdOrderByCreatedAtDesc(postId);
    }

    public Comment createComment(Long postId, String commentText, String userEmail) {
        User user = userService.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        BlogPost post = blogPostService.getPostById(postId);
        
        if (post.getStatus() != BlogPost.Status.PUBLISHED) {
            throw new IllegalStateException("Cannot comment on unpublished posts");
        }
        
        Comment comment = new Comment();
        comment.setPost(post);
        comment.setUser(user);
        comment.setCommentText(commentText);
        
        return commentRepository.save(comment);
    }

    public Comment createComment(Comment comment) {
        return commentRepository.save(comment);
    }
}