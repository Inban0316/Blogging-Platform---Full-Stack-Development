package com.examly.springapp.controller;

 import com.examly.springapp.model.BlogPost;
import com.examly.springapp.service.BlogPostService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/posts")
public class BlogPostController {

    private final BlogPostService blogPostService;

    public BlogPostController(BlogPostService blogPostService) {
        this.blogPostService = blogPostService;
    }

    // GET all posts
    @GetMapping
    public List<BlogPost> getAllPosts() {
        return blogPostService.getAllPosts();
    }

    // GET post by ID
    @GetMapping("/{id}")
    public ResponseEntity<BlogPost> getPostById(@PathVariable Long id) {
        return ResponseEntity.ok(blogPostService.getPostById(id));
    }

    // CREATE post
    @PostMapping
    public ResponseEntity<BlogPost> createPost(@Valid @RequestBody BlogPost blogPost) {
        BlogPost createdPost = blogPostService.createPost(blogPost);
        return ResponseEntity.status(201).body(createdPost);
    }

    // UPDATE post
    @PutMapping("/{id}")
    public ResponseEntity<BlogPost> updatePost(@PathVariable Long id,
                                               @Valid @RequestBody BlogPost blogPost) {
        return ResponseEntity.ok(blogPostService.updatePost(id, blogPost));
    }

    // DELETE post
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deletePost(@PathVariable Long id) {
        blogPostService.deletePost(id);
        return ResponseEntity.ok("{\"message\": \"Blog post deleted successfully\"}");
    }
}
