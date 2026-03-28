package com.examly.springapp.controller;

import com.examly.springapp.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:8081")
public class AdminController {

    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private BlogPostRepository blogPostRepository;
    
    @Autowired
    private CommentRepository commentRepository;
    
    @Autowired
    private TagRepository tagRepository;

    @DeleteMapping("/truncate-all")
    public ResponseEntity<String> truncateAllTables() {
        commentRepository.deleteAll();
        blogPostRepository.deleteAll();
        tagRepository.deleteAll();
        userRepository.deleteAll();
        return ResponseEntity.ok("All tables truncated successfully");
    }

    @GetMapping("/users")
    public ResponseEntity<?> getAllUsers() {
        return ResponseEntity.ok(userRepository.findAll());
    }
}