package com.examly.springapp.controller;

import com.examly.springapp.model.BlogPost;
import com.examly.springapp.model.Report;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.BlogPostRepository;
import com.examly.springapp.repository.ReportRepository;
import com.examly.springapp.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/posts/{postId}/reports")
@CrossOrigin(origins = "http://localhost:8081")
public class ReportController {

    private final ReportRepository reportRepository;
    private final BlogPostRepository blogPostRepository;
    private final UserRepository userRepository;

    public ReportController(ReportRepository reportRepository, BlogPostRepository blogPostRepository, UserRepository userRepository) {
        this.reportRepository = reportRepository;
        this.blogPostRepository = blogPostRepository;
        this.userRepository = userRepository;
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> reportPost(@PathVariable Long postId, 
                                                         @RequestBody Map<String, String> reportData,
                                                         Authentication authentication) {
        User user = userRepository.findByEmail(authentication.getName()).orElseThrow();
        BlogPost post = blogPostRepository.findById(postId).orElseThrow();
        
        if (reportRepository.existsByPostIdAndUserId(postId, user.getId())) {
            Map<String, String> response = new HashMap<>();
            response.put("message", "You have already reported this post");
            return ResponseEntity.badRequest().body(response);
        }
        
        Report report = new Report();
        report.setPost(post);
        report.setUser(user);
        report.setReason(reportData.get("reason"));
        report.setDescription(reportData.get("description"));
        reportRepository.save(report);
        
        Map<String, String> response = new HashMap<>();
        response.put("message", "Post reported successfully");
        
        return ResponseEntity.ok(response);
    }
}