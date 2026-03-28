package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.BlogPost;
import com.examly.springapp.model.User;
import com.examly.springapp.model.Category;
import com.examly.springapp.repository.BlogPostRepository;
import com.examly.springapp.service.CategoryService;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BlogPostService {

    private final BlogPostRepository blogPostRepository;
    private final UserService userService;
    private final CategoryService categoryService;

    public BlogPostService(BlogPostRepository blogPostRepository, UserService userService, CategoryService categoryService) {
        this.blogPostRepository = blogPostRepository;
        this.userService = userService;
        this.categoryService = categoryService;
    }

    public List<BlogPost> getAllPublishedPosts() {
        List<BlogPost> posts = blogPostRepository.findByStatusOrderByCreatedAtDesc(BlogPost.Status.PUBLISHED);
        // Force initialization of lazy-loaded properties
        posts.forEach(post -> {
            if (post.getAuthor() != null) {
                post.getAuthor().getName(); // Initialize author
            }
            if (post.getCategory() != null) {
                post.getCategory().getName(); // Initialize category
            }
            if (post.getTags() != null) {
                post.getTags().size(); // Initialize tags
            }
        });
        return posts;
    }

    public List<BlogPost> getAllPosts() {
        return blogPostRepository.findAll();
    }

    public List<BlogPost> getPostsByAuthor(Long authorId) {
        return blogPostRepository.findByAuthorIdOrderByCreatedAtDesc(authorId);
    }

    public BlogPost getPostById(Long id) {
        return blogPostRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Blog post not found with id: " + id));
    }

    public BlogPost createPost(BlogPost blogPost, String userEmail) {
        User author = userService.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        if (author.getRole() != User.Role.AUTHOR && author.getRole() != User.Role.ADMIN) {
            throw new AccessDeniedException("Only authors can create posts");
        }
        
        blogPost.setAuthor(author);
        
        // Handle category if provided
        if (blogPost.getCategory() != null && blogPost.getCategory().getName() != null) {
            Category category = categoryService.getOrCreateCategory(blogPost.getCategory().getName());
            blogPost.setCategory(category);
        }
        
        return blogPostRepository.save(blogPost);
    }

    public BlogPost updatePost(Long id, BlogPost updatedPost, String userEmail) {
        BlogPost existingPost = getPostById(id);
        User user = userService.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        if (!canModifyPost(existingPost, user)) {
            throw new AccessDeniedException("You can only modify your own posts");
        }
        
        existingPost.setTitle(updatedPost.getTitle());
        existingPost.setContent(updatedPost.getContent());
        existingPost.setStatus(updatedPost.getStatus());
        existingPost.setTags(updatedPost.getTags());
        
        // Handle category update
        if (updatedPost.getCategory() != null && updatedPost.getCategory().getName() != null) {
            Category category = categoryService.getOrCreateCategory(updatedPost.getCategory().getName());
            existingPost.setCategory(category);
        } else {
            existingPost.setCategory(null);
        }
        
        return blogPostRepository.save(existingPost);
    }

    public void deletePost(Long id, String userEmail) {
        BlogPost post = getPostById(id);
        User user = userService.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        if (!canModifyPost(post, user)) {
            throw new AccessDeniedException("You can only delete your own posts");
        }
        
        blogPostRepository.delete(post);
    }

    public List<BlogPost> searchPosts(String query) {
        return blogPostRepository.findByStatusAndTitleContainingIgnoreCaseOrContentContainingIgnoreCase(
                BlogPost.Status.PUBLISHED, query, query);
    }

    public List<BlogPost> getPostsByTag(String tagName) {
        return blogPostRepository.findByStatusAndTagsNameIgnoreCase(BlogPost.Status.PUBLISHED, tagName);
    }

    public List<BlogPost> getPostsByCategory(String categoryName) {
        return blogPostRepository.findByStatusAndCategoryNameIgnoreCase(BlogPost.Status.PUBLISHED, categoryName);
    }

    public void deletePostAsAdmin(Long id) {
        BlogPost post = getPostById(id);
        blogPostRepository.delete(post);
    }

    private boolean canModifyPost(BlogPost post, User user) {
        return user.getRole() == User.Role.ADMIN || 
               (user.getRole() == User.Role.AUTHOR && post.getAuthor().getId().equals(user.getId()));
    }
}