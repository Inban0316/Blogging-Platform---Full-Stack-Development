package com.examly.springapp.controller;

import com.examly.springapp.model.BlogPost;
import com.examly.springapp.model.Like;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.BlogPostRepository;
import com.examly.springapp.repository.LikeRepository;
import com.examly.springapp.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/posts/{postId}/likes")
@CrossOrigin(origins = "http://localhost:8081")
public class LikeController {

    private final LikeRepository likeRepository;
    private final BlogPostRepository blogPostRepository;
    private final UserRepository userRepository;

    public LikeController(LikeRepository likeRepository, BlogPostRepository blogPostRepository, UserRepository userRepository) {
        this.likeRepository = likeRepository;
        this.blogPostRepository = blogPostRepository;
        this.userRepository = userRepository;
    }

    @GetMapping
    public ResponseEntity<Map<String, Object>> getLikeInfo(@PathVariable Long postId, Authentication authentication) {
        long likeCount = likeRepository.countByPostId(postId);
        boolean isLiked = false;
        
        if (authentication != null) {
            User user = userRepository.findByEmail(authentication.getName()).orElse(null);
            if (user != null) {
                isLiked = likeRepository.existsByPostIdAndUserId(postId, user.getId());
            }
        }
        
        Map<String, Object> response = new HashMap<>();
        response.put("likeCount", likeCount);
        response.put("isLiked", isLiked);
        
        return ResponseEntity.ok(response);
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> toggleLike(@PathVariable Long postId, Authentication authentication) {
        User user = userRepository.findByEmail(authentication.getName()).orElseThrow();
        BlogPost post = blogPostRepository.findById(postId).orElseThrow();
        
        Optional<Like> existingLike = likeRepository.findByPostIdAndUserId(postId, user.getId());
        
        if (existingLike.isPresent()) {
            likeRepository.delete(existingLike.get());
        } else {
            Like like = new Like();
            like.setPost(post);
            like.setUser(user);
            likeRepository.save(like);
        }
        
        long likeCount = likeRepository.countByPostId(postId);
        boolean isLiked = likeRepository.existsByPostIdAndUserId(postId, user.getId());
        
        Map<String, Object> response = new HashMap<>();
        response.put("likeCount", likeCount);
        response.put("isLiked", isLiked);
        
        return ResponseEntity.ok(response);
    }
}