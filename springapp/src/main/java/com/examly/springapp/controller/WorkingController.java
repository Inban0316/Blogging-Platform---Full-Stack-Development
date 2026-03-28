package com.examly.springapp.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;
import java.util.Random;
import java.util.Date;

@RestController
@CrossOrigin(origins = "*")
public class WorkingController {

    private static final List<Map<String, Object>> posts = new ArrayList<>();
    
    static {
        // Initialize with sample posts
        initializePosts();
    }
    
    private static void initializePosts() {
        Map<String, Object> post1 = new HashMap<>();
        post1.put("id", 1);
        post1.put("title", "Getting Started with React.js");
        post1.put("content", "React.js is a powerful JavaScript library for building user interfaces...");
        post1.put("author", "John Doe");
        post1.put("creationDate", "2025-09-11T10:00:00Z");
        post1.put("category", "Web Development");
        posts.add(post1);

        Map<String, Object> post2 = new HashMap<>();
        post2.put("id", 2);
        post2.put("title", "Java Spring Boot Best Practices");
        post2.put("content", "Spring Boot has revolutionized Java development...");
        post2.put("author", "Jane Smith");
        post2.put("creationDate", "2025-09-11T11:00:00Z");
        post2.put("category", "Programming");
        posts.add(post2);
    }
    
    @GetMapping("/api/working-posts")
    public List<Map<String, Object>> getWorkingPosts() {
        return posts;
    }

    @GetMapping("/api/working-health")
    public Map<String, String> getWorkingHealth() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "Backend is running");
        response.put("message", "Connection successful");
        response.put("timestamp", new Date().toString());
        return response;
    }

    @PostMapping("/api/working-posts")
    public Map<String, Object> createPost(@RequestBody Map<String, Object> postData) {
        Map<String, Object> newPost = new HashMap<>();
        newPost.put("id", new Random().nextInt(1000) + 3);
        newPost.put("title", postData.get("title"));
        newPost.put("content", postData.get("content"));
        newPost.put("author", "Test User");
        newPost.put("creationDate", new Date().toString());
        newPost.put("category", postData.get("category"));
        newPost.put("status", "PUBLISHED");
        
        // Add to the posts list so it appears in dashboard
        posts.add(newPost);
        
        return newPost;
    }
}