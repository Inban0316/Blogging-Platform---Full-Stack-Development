package com.examly.springapp.controller;

import com.examly.springapp.model.BlogPost;
import com.examly.springapp.service.BlogPostService;
import com.examly.springapp.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/posts")
@CrossOrigin(origins = "http://localhost:8081")
public class BlogPostController {

    private final BlogPostService blogPostService;
    private final UserService userService;

    public BlogPostController(BlogPostService blogPostService, UserService userService) {
        this.blogPostService = blogPostService;
        this.userService = userService;
    }

    @GetMapping
    public ResponseEntity<List<BlogPost>> getAllPublishedPosts() {
        try {
            List<BlogPost> posts = blogPostService.getAllPublishedPosts();
            return ResponseEntity.ok(posts);
        } catch (Exception e) {
            System.err.println("Error fetching posts: " + e.getMessage());
            return ResponseEntity.ok(new ArrayList<>());
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<BlogPost> getPostById(@PathVariable Long id) {
        return ResponseEntity.ok(blogPostService.getPostById(id));
    }

    @GetMapping("/search")
    public List<BlogPost> searchPosts(@RequestParam String q) {
        return blogPostService.searchPosts(q);
    }

    @GetMapping("/tag/{tagName}")
    public List<BlogPost> getPostsByTag(@PathVariable String tagName) {
        return blogPostService.getPostsByTag(tagName);
    }

    @GetMapping("/category/{categoryName}")
    public List<BlogPost> getPostsByCategory(@PathVariable String categoryName) {
        return blogPostService.getPostsByCategory(categoryName);
    }

    @GetMapping("/author/my-posts")
    @PreAuthorize("hasRole('AUTHOR') or hasRole('ADMIN')")
    public List<BlogPost> getMyPosts(Authentication authentication) {
        String userEmail = authentication.getName();
        Long userId = userService.findByEmail(userEmail).get().getId();
        return blogPostService.getPostsByAuthor(userId);
    }

    @PostMapping
    @PreAuthorize("hasRole('AUTHOR') or hasRole('ADMIN')")
    public ResponseEntity<BlogPost> createPost(@Valid @RequestBody BlogPost blogPost, 
                                               Authentication authentication) {
        String userEmail = authentication.getName();
        BlogPost createdPost = blogPostService.createPost(blogPost, userEmail);
        return ResponseEntity.status(201).body(createdPost);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('AUTHOR') or hasRole('ADMIN')")
    public ResponseEntity<BlogPost> updatePost(@PathVariable Long id,
                                               @Valid @RequestBody BlogPost blogPost,
                                               Authentication authentication) {
        String userEmail = authentication.getName();
        return ResponseEntity.ok(blogPostService.updatePost(id, blogPost, userEmail));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('AUTHOR') or hasRole('ADMIN')")
    public ResponseEntity<Map<String, String>> deletePost(@PathVariable Long id,
                                                           Authentication authentication) {
        String userEmail = authentication.getName();
        blogPostService.deletePost(id, userEmail);
        
        Map<String, String> response = new HashMap<>();
        response.put("message", "Blog post deleted successfully");
        return ResponseEntity.ok(response);
    }
}